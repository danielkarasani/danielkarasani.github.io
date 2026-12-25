#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const SITE_URL = 'https://danielkarasani.github.io';
const TODAY = '2026-12-21';

// ============================================================================
// CRISP MONOCHROME SVG ICONS (ZERO OS EMOJI DRIFT)
// ============================================================================
const ICONS = {
    search: '<svg xmlns="http://www.w3.org/2000/svg" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>',
    sparkles: '<svg xmlns="http://www.w3.org/2000/svg" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z"></path><path d="M19 3v4"></path><path d="M21 5h-4"></path><path d="M5 17v4"></path><path d="M7 19H3"></path></svg>',
    moon: '<svg xmlns="http://www.w3.org/2000/svg" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>',
    arrowRight: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>',
    arrowUp: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="12" y1="19" x2="12" y2="5"></line><polyline points="5 12 12 5 19 12"></polyline></svg>',
    ext: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>',
    download: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>',
    checkBadge: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>',
    cpu: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="2" ry="2"></rect><rect x="9" y="9" width="6" height="6"></rect><line x1="9" y1="1" x2="9" y2="4"></line><line x1="15" y1="1" x2="15" y2="4"></line><line x1="9" y1="20" x2="9" y2="23"></line><line x1="15" y1="20" x2="15" y2="23"></line><line x1="20" y1="9" x2="23" y2="9"></line><line x1="20" y1="14" x2="23" y2="14"></line><line x1="1" y1="9" x2="4" y2="9"></line><line x1="1" y1="14" x2="4" y2="14"></line></svg>',
    cog: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>',
    trend: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline><polyline points="17 6 23 6 23 12"></polyline></svg>',
    sliders: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" y1="21" x2="4" y2="14"></line><line x1="4" y1="10" x2="4" y2="3"></line><line x1="12" y1="21" x2="12" y2="12"></line><line x1="12" y1="8" x2="12" y2="3"></line><line x1="20" y1="21" x2="20" y2="16"></line><line x1="20" y1="12" x2="20" y2="3"></line><line x1="1" y1="14" x2="7" y2="14"></line><line x1="9" y1="8" x2="15" y2="8"></line><line x1="17" y1="16" x2="23" y2="16"></line></svg>',
    book: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>',
    landmark: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="3" y1="22" x2="21" y2="22"></line><line x1="6" y1="18" x2="6" y2="11"></line><line x1="10" y1="18" x2="10" y2="11"></line><line x1="14" y1="18" x2="14" y2="11"></line><line x1="18" y1="18" x2="18" y2="11"></line><polygon points="12 2 20 7 4 7"></polygon></svg>',
    fileSearch: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><circle cx="11.5" cy="14.5" r="2.5"></circle><line x1="13.3" y1="16.3" x2="15.5" y2="18.5"></line></svg>',
    globe: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>',
    spark: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>',
    shield: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>',
    monitor: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line></svg>',
    car: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 16H9m10 0h3v-3.15a1 1 0 0 0-.84-.99L16 11l-2.7-3.6a1 1 0 0 0-.8-.4H5.24a2 2 0 0 0-1.8 1.1l-.8 1.63A6 6 0 0 0 2 12.42V16h2"></path><circle cx="6.5" cy="16.5" r="2.5"></circle><circle cx="16.5" cy="16.5" r="2.5"></circle></svg>',
    linkedin: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>',
    github: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>',
    mail: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>',
    whatsapp: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.04-.967-.281-.099-.488-.15-.693.148-.205.297-.771.967-.945 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.693-1.67-.948-2.285-.25-.598-.505-.517-.694-.527-.174-.009-.373-.009-.571-.009s-.521.074-.794.372c-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.703.248-1.302.173-1.422-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.029 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>',
    flask: '<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 3h6"></path><path d="M10 3v6.5L4.8 18.2A2 2 0 0 0 6.5 21h11a2 2 0 0 0 1.7-2.8L14 9.5V3"></path><path d="M8.5 14h7"></path></svg>'
};

const AIR_SLIDES = [
    { src: 'images/air-analyzer-real-front.webp', contain: false },
    { src: 'images/air-analyzer-real-pcb-main.webp', contain: true },
    { src: 'images/air-analyzer-real-angle.webp', contain: false },
    { src: 'images/air-analyzer-real-schematic.webp', contain: true }
];

const AR_SLIDES = [
    { src: 'images/ar-maintenance-framework.svg', contain: false },
    { src: 'images/ar-hololens-public-domain.webp', contain: false },
    { src: 'images/ar-automation-public-domain.webp', contain: false }
];

const VGR_SLIDES = [
    { src: 'images/vgr-plc-overview.svg', contain: false },
    { src: 'images/vgr-plc-state-chart.webp', contain: true },
    { src: 'images/vgr-plc-code.webp', contain: true }
];

const IKEA_SLIDES = [
    { src: 'images/ikea-vistable-layout-1.webp', contain: false },
    { src: 'images/ikea-vistable-layout-2.webp', contain: false },
    { src: 'images/ikea-vistable-assembly.webp', contain: false }
];

const PPS_SLIDES = [
    { src: 'images/pps-konditorei-architecture.svg', contain: false },
    { src: 'images/pps-konditorei-tool-ui.webp', contain: true }
];

// ============================================================================
// TRILINGUAL CONTENT MODEL (EN / DE / IT: FORMAL SIE IN DE, FORMAL LEI IN IT)
// ============================================================================
const DATA = {
    en: {
        lang: 'en',
        suffix: '',
        ogLocale: 'en_GB',
        ogAlternates: ['de_DE', 'it_IT'],
        skipLink: 'Skip to main content',
        preloaderText: 'INITIALISING ENGINEERING SYSTEM...',
        navAria: 'Main navigation',
        searchAria: 'Search site (Ctrl+K)',
        fxAria: 'Toggle visual effects (Full / Minimal)',
        themeAria: 'Toggle light and dark theme',
        menuAria: 'Toggle navigation menu',
        backToTopAria: 'Back to top',
        highlightsAria: 'Key Highlights',
        langAria: {
            en: 'Switch language to English',
            de: 'Switch language to German',
            it: 'Switch language to Italian'
        },
        nav: {
            about: 'About',
            projects: 'Projects',
            experience: 'Experience',
            education: 'Education',
            skills: 'Skills',
            blog: 'Blog',
            contact: 'Contact'
        },
        pages: {
            index: {
                file: 'index.html',
                canonical: `${SITE_URL}/`,
                title: 'Daniel Karasani | Industrial & Mechanical Engineering Portfolio',
                description: 'Portfolio of Daniel Karasani, Industrial & Mechanical Engineering Student (Automation) at unibz specialising in Process Optimisation, Digital Transformation, EAM Systems, and Data Analysis.'
            },
            about: {
                file: 'about.html',
                canonical: `${SITE_URL}/about.html`,
                title: 'About Daniel Karasani | Engineering Philosophy & Dual-Study Journey',
                description: 'Learn about Daniel Karasani’s engineering philosophy, his four-year industry path with unibz and Dr. Schär (1 yr internship + 3 yrs dual study), and his current AR & AI maintenance thesis.'
            },
            air: {
                file: 'air-analyzer.html',
                canonical: `${SITE_URL}/air-analyzer.html`,
                title: 'Air Analyser Case Study | Daniel Karasani',
                description: 'Prototype of an indoor air quality monitoring station with custom dual PCBs, industrial Sensirion sensors, and Assembler firmware on an NXP MCU.'
            },
            blog: {
                file: 'blog.html',
                canonical: `${SITE_URL}/blog.html`,
                title: 'The Logic Log | Engineering Blog by Daniel Karasani',
                description: 'Engineering insights, industrial maintenance research, and practical digital tools documented by Daniel Karasani.'
            },
            privacy: {
                file: 'privacy.html',
                canonical: `${SITE_URL}/privacy.html`,
                title: 'Privacy & Legal Notice | Daniel Karasani',
                description: 'GDPR (EU 2016/679) privacy and legal notice covering GitHub Pages static hosting, cookieless GoatCounter analytics, Web3Forms contact submissions, and local browser storage.'
            }
        },
        hero: {
            tagline: 'Industrial & Mechanical Engineering Student (Automation) @ unibz',
            h1Line1: 'Engineering systems.',
            h1Line2: 'Optimising reality.',
            rotatorSr: 'Focus areas: Automating industrial systems, Driving process optimisation, Enabling digital transformation, Turning plant data into action, Bridging technology and business.',
            rotatorInitial: 'Automating industrial systems.',
            pillars: ['Process Optimisation', 'Digital Transformation', 'Data Analysis', 'Bridging Technology & Business'],
            quote: '“Progress begins in the mind and reveals itself in performance.”',
            intro: 'I thrive at the crossroads of electronics, digitalisation, and economics. I love the technical challenge of circuits, automation, and code, and I never lose sight of measurable business reality.',
            ctaExp: 'View Experience',
            ctaContact: 'Get in Touch',
            cvLabel: 'CV (PDF)',
            cvAvail: 'available on request',
            cvRequest: 'Ask for my CV',
            siteUpdated: 'Site updated: Dec 2026'
        },
        highlights: [
            { value: '4 yrs', label: 'Dr. Schär (1 yr Internship + 3 yrs Dual Study)' },
            { value: 'B.Sc. L-09', label: 'Industrial & Mechanical Engineering (Automation)' },
            { value: 'DE · IT · EN', label: 'German Native · Italian C1 · English C1' },
            { value: '9 Credentials', label: 'Language, AI, IT & Industrial Safety' }
        ],
        about: {
            heading: 'Who I Am',
            p1: 'I’ve always been fascinated by how things work, but I’m even more obsessed with how to make them work better. As an aspiring engineer, I view the world through a lens of analytical curiosity, grounded in pragmatic execution.',
            p2: 'To me, innovation isn’t about ignoring the past; it’s about building upon it. I strive to understand the history of a system so I can focus my energy on solutions that solve actual problems and create real value through innovation.',
            statement: '“I believe the best engineering doesn’t just push technology forward. It pushes the business forward.”',
            focusHeading: 'Professional Focus Areas',
            focusPillars: [
                { icon: 'cog', title: 'Industrial Engineering' },
                { icon: 'trend', title: 'Economic Analysis & Strategy Development' },
                { icon: 'sliders', title: 'Process Optimisation & Digital Transformation' },
                { icon: 'book', title: 'Knowledge Management' },
                { icon: 'landmark', title: 'Political Consulting' },
                { icon: 'fileSearch', title: 'Fact, Data & Thematic Research' }
            ],
            cta: 'Read My Full Story'
        },
        projects: {
            heading: 'Featured Projects',
            lead: 'From bare-metal Assembler PCBs and IEC 61131-3 PLC robotics to 3D factory planning, AGV intralogistics, and industrial AR thesis research.',
            spotlight: {
                kicker: 'Currently Building',
                title: 'Octapse: Local-First Notes & Tasks',
                status: 'In active development · No public download yet',
                desc: 'A note-taking and task app for Linux and Android that keeps everything as plain Markdown files in a folder you choose. No account, works offline.',
                role: '<strong>My role:</strong> the idea and the direction are mine. I decide what the app should do and which rules it follows; the code is written with an AI coding assistant.',
                chips: ['Tauri 2', 'Rust', 'Svelte 5', 'SQLite FTS5'],
                caseHref: 'octapse.html',
                caseLabel: 'Read Case Study',
                siteHref: 'https://octapse-site.octapse.workers.dev',
                siteLabel: 'Octapse Website'
            },
            items: [
                {
                    slides: AIR_SLIDES,
                    tagline: 'Hardware & Embedded · Oct 2020 - May 2021',
                    title: 'Air Analyser: Precision IAQ',
                    desc: 'Prototype of an indoor air quality monitoring station with custom dual-board EAGLE PCBs, MCERTS optical PM2.5 & VOC sensors, and Assembler firmware on an NXP MC9S08AW32 microcontroller.',
                    chip: 'Assembler · EAGLE · I2C/SPI',
                    linkHref: 'air-analyzer.html',
                    linkLabel: 'View Case Study',
                    external: false
                },
                {
                    slides: AR_SLIDES,
                    tagline: 'Bachelor Thesis Research · Ongoing',
                    title: 'AR in Industrial Maintenance',
                    desc: 'Investigating digital transformation in food manufacturing by designing a framework that integrates Augmented Reality with AI and Condition Monitoring to minimise unplanned operational downtime.',
                    chip: 'AR · AI · Smart Maintenance',
                    linkHref: 'ar-maintenance.html',
                    linkLabel: 'Read Research Note',
                    external: false
                },
                {
                    slides: VGR_SLIDES,
                    tagline: 'Industrial Automation · Jul 2024 · Solo Module',
                    title: '3-Axis Vacuum Gripper Robot (PLC)',
                    desc: 'Modular IEC 61131-3 FBD PLC controller for a 24V Fischertechnik VGR lab cell featuring Homing calibration, closed-loop 3-encoder/PWM axis control with Z-first collision avoidance, and pneumatic 3/2 valve sequencing.',
                    chip: 'IEC 61131-3 · FBD · Encoders/PWM',
                    linkHref: 'vgr-plc-automation.html',
                    linkLabel: 'View Case Study',
                    external: false
                },
                {
                    slides: IKEA_SLIDES,
                    tagline: 'Factory Design · Jun 2024',
                    title: 'IKEA-ALVE: Factory & visTABLE Layout',
                    desc: '30-year European site break-even analysis, 5-station LCR/LNFT assembly balancing, Kanban/CONWIP pull sizing, quantitative Cobot rejection, and interactive 3D visTABLE factory layouts via CRAFT & ALDEP.',
                    chip: 'visTABLE · CRAFT/ALDEP · Lean',
                    linkHref: 'ikea-vistable-factory.html',
                    linkLabel: 'View Case Study',
                    external: false
                },
                {
                    bgImg: 'images/duka-intralogistics-architecture.svg',
                    tagline: 'Industry Challenge duka AG · Jan 2024',
                    title: 'Shipping Warehouse AGV Automation',
                    desc: 'Hybrid counterweight AGV (without straddle legs) & roller-conveyor concept for a 25 pallets/h facility, validated with AutoCAD time-motion studies (81.1 s avg cycle vs 2.4 min takt; ~36% 3-year ROI).',
                    chip: 'AGV · AutoCAD · Intralogistics',
                    linkHref: 'duka-intralogistics.html',
                    linkLabel: 'View Case Study',
                    external: false
                },
                {
                    slides: PPS_SLIDES,
                    tagline: 'Production Planning · May 2023',
                    title: 'Konditorei MAX: Excel/VBA PPS Tool',
                    desc: '19-sheet, 65-chart VBA production planning workbench uniting 6-season demand forecasting, 95% service-level safety stock (z = 1.645), standardised labour costing, and EOQ batch sizing across 12 SKUs.',
                    chip: 'Excel · VBA · EOQ & Forecasting',
                    linkHref: 'pps-konditorei-max.html',
                    linkLabel: 'View Case Study',
                    external: false
                }
            ]
        },
        experience: {
            heading: 'Professional Experience',
            trademarkNote: 'Names and logos belong to their respective owners and are shown only to identify my employers and places of study.',
            trademarkLink: 'Trademark notice',
            lead: 'Four years of industrial engineering at Dr. Schär (1 yr internship + 3 yrs cooperative dual study) paired with family-business digital administration and hands-on electrical & HVAC traineeships.',
            schaer: {
                totalDates: 'Jul 2021 - Jul 2025 · 4 yrs (1 yr Internship + 3 yrs Dual Study)',
                roles: [
                    {
                        title: 'Global Production Engineer',
                        badges: ['Dual Study', 'On-site'],
                        meta: 'Jun 2023 - Jul 2025 (2 yrs 2 mos) · Postal (Burgstall), South Tyrol, Italy',
                        bullets: [
                            'Played a key role in the cross-plant implementation of enterprise maintenance software (EAM) through independent consolidation and governance of master data.',
                            'Moved data from the previous Microsoft Dynamics NAV system into IFS Ultimo, exporting, preparing, and importing it with large Excel files and SQL.',
                            'Built additional processes and functions in Ultimo, and worked with Ultimo support to resolve errors and adapt workflows.',
                            'Collected and consolidated CO₂ and resource data (electricity, water, energy, waste) from all production sites while covering for a department colleague.'
                        ],
                        moreLabel: 'Show 5 more responsibilities (9 total)',
                        moreBullets: [
                            'Developed structured user documentation and training video tutorials to strengthen user adoption and day-to-day application efficiency.',
                            'Created layouts of the production lines and machines so that they could be displayed visually in the maintenance system.',
                            'Labelled machines at the Laives (Leifers) plant with Ultimo QR codes, so that they can be scanned with the smartphone app.',
                            'Counted warehouse stock at the Postal (Burgstall) and later the Laives plant, and corrected the inventory on site and in the system.',
                            'Provided integral support to the global production engineering department across operational and organisational project tasks.'
                        ],
                        skills: ['EAM Software (IFS Ultimo)', 'Data Migration', 'SQL', 'Microsoft Dynamics NAV', 'Master Data', 'CO₂ & Resource Data', 'Inventory Control', 'Technical Documentation']
                    },
                    {
                        title: 'Global Technical Project Manager',
                        badges: ['Dual Study', 'On-site'],
                        meta: 'Jan 2023 - Jun 2023 (6 mos) · Postal (Burgstall), South Tyrol, Italy',
                        bullets: [
                            'Managed and coordinated technical engineering projects across international food manufacturing sites.'
                        ],
                        skills: ['Technical Project Management', 'MS Office 365', 'Microsoft PowerPoint']
                    },
                    {
                        title: 'Corporate Technical Project Manager',
                        badges: ['Dual Study', 'On-site'],
                        meta: 'Jul 2022 - Dec 2022 (6 mos) · Postal (Burgstall), South Tyrol, Italy',
                        bullets: [
                            'Collaborated on high-priority, cross-group investment projects across all plants and authored technical specifications (general requirements & system specs).',
                            'Supervised the technical and organisational cross-plant rollout of maintenance & servicing software (EAM).',
                            'Drove data-driven decision-making processes in production and maintained internal PowerBI dashboards.',
                            'Identified performance optimisations and proposed capital investments for further automation and rationalisation.'
                        ],
                        moreLabel: 'Show 6 more responsibilities (10 total)',
                        moreBullets: [
                            'Drafted cross-plant technology guidelines and standardised engineering solutions across international sites.',
                            'Optimised and stabilised production processes directly on behalf of respective plant managers.',
                            'Steered technology projects utilising internal corporate project management instruments.',
                            'Reported project status, milestones, and progress transparently to senior leadership.',
                            'Supported technical purchasing workflows and vendor specification alignment.',
                            'Assisted in verifying and releasing technical project invoices.'
                        ],
                        skills: ['PowerBI', 'EAM Software', 'Analytical Skills', 'Technical Specifications', 'Microsoft Dynamics NAV']
                    },
                    {
                        title: 'Corporate Technical Project Intern',
                        badges: ['Internship', 'Hybrid'],
                        meta: 'Jul 2021 - Jun 2022 (1 yr) · Postal (Burgstall), South Tyrol, Italy',
                        bullets: [
                            'Participated in implementing and consolidating master data for cross-site maintenance software, with a dedicated focus on spare parts management.',
                            'Optimised corporate standard documents by integrating structured form-control elements.',
                            'Supported the specialist engineering department in operational project execution.'
                        ],
                        skills: ['EAM Software', 'Spare Parts Management', 'Microsoft Office', 'Visual Basic / VBA']
                    }
                ],
                reference: {
                    badge: 'Verified Employer Reference · Arbeitszeugnis',
                    period: 'Dual-Study Employment: Jul 2022 - Jul 2025',
                    quote: '“He worked consistently with great independence, structure, and diligence, achieving consistently excellent results. Through his proactive commitment, he contributed significantly to the successful advancement of our technical processes. He always fulfilled all assigned tasks to our fullest satisfaction; his conduct toward supervisors and colleagues was exemplary at all times.”',
                    originalNote: 'Translated excerpt from the official German Arbeitszeugnis (top evaluation tier: “stets zu unserer vollsten Zufriedenheit” · “jederzeit vorbildlich”).',
                    source: 'Dr. Schär AG · Burgstall (IT), June 2025',
                    availability: 'Full certificate & supervisor reference contact available upon request.'
                }
            },
            idal: {
                datePrefix: 'Feb 2022 - Present',
                durationFallback: '4 yrs 10 mos',
                company: 'IDAL BAU of Karasani Fatos',
                role: 'Office Assistant in Administration',
                badges: ['Part-time', 'Family Business'],
                meta: 'Merano, South Tyrol, Italy',
                intro: 'Administrative office assistant in my father’s self-employed construction business, streamlining day-to-day digital operations.',
                bullets: [
                    'Support daily administrative operations of a self-employed construction business, ensuring smooth workflows and timely completion of office tasks.',
                    'Prepare and issue quotes, price calculations, and invoices using MS Office 365, improving document accuracy.',
                    'Manage email correspondence with clients, suppliers, and partners with clear, professional communication.',
                    'Maintain an organised digital and physical filing system for records, contracts, and project documentation.',
                    'Assist with computer-based and digital office workflows to improve efficiency in a one-person enterprise.',
                    'Coordinate scheduling and client service requests, supporting business continuity and customer satisfaction.'
                ],
                skills: ['Microsoft Office 365', 'Digital Workflows', 'Cost Calculations', 'Client Communication']
            },
            traineeships: {
                dates: 'Jul 2019 - Aug 2020',
                heading: 'Technical Traineeships',
                zoeschg: {
                    title: 'Electrical Technician Traineeship | Zoeschg GmbH (Electric Innovation)',
                    badges: ['Internship', 'On-site'],
                    meta: 'Jul 2020 - Aug 2020 (2 mos) · Merano, South Tyrol, Italy',
                    bullets: [
                        'Performed maintenance and servicing of electrical installations and systems.',
                        'Installed smart lighting systems across residential and commercial environments.',
                        'Installed electric vehicle (EV) charging stations and supported functional testing under supervision.',
                        'Built hands-on practical fluency with electrical tools, workplace safety procedures, and field workflows.'
                    ],
                    skills: ['Electrical Installation', 'Electrical Maintenance', 'Smart Lighting', 'EV Charging Stations'],
                    reference: {
                        badge: 'Verified Internship Confirmation · Praktikumsbestätigung',
                        period: 'Internship: 1 Jul - 31 Aug 2020',
                        quote: '“Mr Karasani proved to be very courteous, collegial, punctual, and highly conscientious, and we wish him all the best for his future professional career.”',
                        originalNote: 'Translated excerpt from the official German internship confirmation (“sehr zuvorkommend, kollegial, pünktlich und sehr gewissenhaft”).',
                        source: 'Zoeschg GmbH - Srl · Merano (BZ), April 2021',
                        availability: 'Full internship confirmation available upon request.'
                    }
                },
                frigotherm: {
                    title: 'Refrigeration Technician Traineeship | Frigotherm Ferrari GmbH/Srl',
                    badges: ['Internship', 'Full-time', 'On-site'],
                    meta: 'Jul 2019 - Aug 2019 (2 mos) · Lana, South Tyrol, Italy',
                    bullets: [
                        'Worked full-time primarily in the assembly and installation of commercial refrigeration systems.',
                        'Performed routine maintenance, servicing, and first-line troubleshooting tasks.',
                        'Supported field technicians with system diagnostics and component replacements.',
                        'Built practical foundations in thermodynamics, cooling circuits, and HVAC operations.'
                    ],
                    skills: ['Refrigeration Assembly', 'Mechanics', 'Electrical Installation', 'HVAC & Thermodynamics'],
                    reference: {
                        badge: 'Verified Employment Confirmation · Arbeitsbestätigung',
                        period: 'Full-time Employment: 1 Jul - 31 Aug 2019',
                        quote: '“He consistently performed his work to the fullest satisfaction of his supervisors and was a very strong support to us throughout the summer months.”',
                        originalNote: 'Translated excerpt from the official German employment confirmation (“immer zur vollsten Zufriedenheit der Vorgesetzten” · primary area: refrigeration system assembly).',
                        source: 'Frigotherm Ferrari Srl / GmbH · Lana (BZ), May 2020',
                        availability: 'Full employment confirmation available upon request.'
                    }
                }
            }
        },
        education: {
            heading: 'Education & Credentials',
            unibz: {
                name: 'Free University of Bolzano (unibz)',
                faculty: 'Faculty of Engineering',
                facultyUrl: 'https://www.unibz.it/en/faculties/engineering/',
                dates: 'Sep 2021 - Expected Mar 2027 · Dual-Study Track (Dr. Schär)',
                degree: '<strong>Bachelor of Science (B.Sc., Class L-09)</strong> in Industrial and Mechanical Engineering.',
                detail: 'Trilingual dual study programme (<em>Cooperative &amp; Work-Integrated Higher Education</em>) with a major in <strong>Industrial Automation</strong> and Industry 4.0 focus, combined with 4 years of industry experience at <strong>Dr. Schär</strong> (1 yr internship 2021-2022 + 3 yrs dual-study employment 2022-2025). Expected graduation: <strong>March 2027 (Spring 2027)</strong>, followed by planned Master’s studies in <strong>Industrial Engineering &amp; Management (Wirtschaftsingenieurwesen)</strong> at <strong>TU Wien</strong>.',
                courseworkTitle: 'Core Study Plan & Methods',
                coursework: ['Automation Components', 'Process Engineering', 'Quality Management & FMEA', 'Production Planning & Control', 'Lean Manufacturing', 'Plant & Production Management', 'Production Logistics', 'Mechanical Design & Materials', 'Business Admin & Marketing'],
                linkFaculty: 'Faculty of Engineering',
                linkVideo: 'Programme Overview Video'
            },
            tfo: {
                name: 'TFO “Oskar von Miller” Merano',
                faculty: 'Technological High School · Merano',
                dates: '2016 - 2021',
                degree: '<strong>Upper Secondary Technical High School Diploma (Matura)</strong>',
                detail: 'Electronics &amp; Electrical Engineering with specialisation in <strong>Electronics, Robotics &amp; Industrial Informatics</strong>.',
                courseworkTitle: 'Core Technical Subjects',
                coursework: ['Electronics', 'Automation Technology', 'Electrical & Electronic System Design', 'PCB Design (EAGLE)', 'Computer Science', 'Technical Drawing', 'Applied Technologies', 'Physics & Law/Economics'],
                linkProject: 'View Air Analyser Matura Case Study'
            },
            certsHeading: 'Licences & Certifications',
            verifyLabel: 'Verify Credential',
            idPrefix: 'Credential ID:',
            issuedPrefix: 'Issued',
            certs: [
                { icon: 'globe', title: 'English C1 Certification', issuer: 'Free University of Bolzano (unibz)', date: 'Aug 2025', id: 'QvtSslDJQVm-1PUg1i5puQ', url: 'https://bestr.it/award/show/QvtSslDJQVm-1PUg1i5puQ' },
                { icon: 'globe', title: 'IELTS Academic: Band 6.5', issuer: 'IELTS Official', date: 'May 2025', id: '', url: '' },
                { icon: 'globe', title: 'Bilingualism Certificate C1 (German / Italian)', issuer: 'Autonomous Province of Bolzano - South Tyrol', date: 'Sep 2023', id: '', url: '', onRequest: true },
                { icon: 'spark', title: 'Career Essentials in Generative AI', issuer: 'Microsoft & LinkedIn', date: 'Jun 2023', id: '', url: 'https://www.linkedin.com/learning/certificates/6bd8c3ec6b130cd04a8d83e5f5e0f8884868be1f4a182c84f0200d91ff7121a0/' },
                { icon: 'globe', title: 'Italiano C1 Certification', issuer: 'Free University of Bolzano (unibz)', date: 'Mar 2023', id: 'yWsoFiZRSviszT-v4Dv1kA', url: 'https://bestr.it/award/show/yWsoFiZRSviszT-v4Dv1kA' },
                { icon: 'car', title: 'Driving Licence (Class B)', issuer: 'Ministry of Infrastructure and Transport (IT)', date: 'Oct 2020', id: '', url: '' },
                { icon: 'shield', title: 'Specific Health & Safety Training (ATECO C, F, H, J)', issuer: 'Autonomous Province of Bolzano - South Tyrol', date: 'Jan 2019', id: '', url: '' },
                { icon: 'monitor', title: 'ECDL: European Computer Driving Licence', issuer: 'AICA (Italian Computer Society)', date: 'Dec 2018', id: '2304856', url: '' },
                { icon: 'shield', title: 'Occupational Health & Safety (General Basic, 4h)', issuer: 'Autonomous Province of Bolzano - South Tyrol', date: 'Dec 2017', id: '', url: '' }
            ]
        },
        skills: {
            heading: 'Technical Knowledge & Skills',
            moreLabel: 'Show {n} more',
            categories: [
                {
                    title: 'Engineering & Operations',
                    tags: ['Industrial Engineering', 'Digitalisation', 'Technical Project Management', 'Process Optimisation', 'Lean Manufacturing', 'Smart Manufacturing', 'FMEA', 'Technical Documentation', 'Knowledge Management', 'Strategic Development']
                },
                {
                    title: 'Enterprise Systems & BI',
                    tags: ['PowerBI', 'IFS Ultimo (EAM)', 'Microsoft Dynamics (NAV / 365)', 'Data Analysis', 'Excel & VBA', 'Databases & Data Migration', 'Inventory & Warehouse Management', 'Microsoft Office 365', 'Data Privacy']
                },
                {
                    title: 'Software, CAD & Hardware',
                    tags: ['AutoCAD', 'ANSYS (Basic)', 'MSC Adams', 'visTABLE', 'Autodesk EAGLE (PCB)', 'Electronics', 'Electrical Engineering', 'Mechanical Engineering', 'Electrical Installation']
                },
                {
                    title: 'Automation, Simulation & Code',
                    tags: ['MATLAB / Simulink', 'C# / Visual Basic', 'SQL', 'Arduino (C/C++)', 'Assembly (Assembler)', 'Siemens Step 7 (PLC)', 'Siemens LOGO!', 'LTSpice', 'Maple', 'Markdown', 'Open-Source Tools', 'Git', 'Visual Studio']
                },
                {
                    title: 'Analytical & Leadership',
                    tags: ['Analytical Problem Solving', 'Cross-Functional Teamwork', 'Project Management', 'Decision Making', 'Adaptability', 'Communication', 'Organisation', 'Time Management']
                },
                {
                    title: 'Languages',
                    isLang: true,
                    tags: ['German (Native)', 'Italian (C1 · Bilingualism Certificate, Province of Bolzano)', 'English (C1 · unibz Language Certificate)']
                }
            ],
            verifiedTitle: 'Passed LinkedIn Skill Assessments:',
            verifiedItems: ['C#', 'AutoCAD', 'Git', 'Microsoft PowerPoint']
        },
        expertise: {
            heading: 'Core Expertise & Interests',
            moreLabel: 'Show {n} more interests',
            tags: ['Industrial Engineering', 'Industrial Automation', 'Digital Transformation', 'Innovation', 'Industry 4.0 & 5.0', 'Artificial Intelligence', 'Process Optimisation', 'Data Analysis', 'Production Processes', 'Lean Management', 'Continuous Improvement', 'Smart Maintenance', 'Augmented & Virtual Reality', 'Robotics', 'Sustainability', 'Circular Economy', 'New Didactic Systems', 'Personal Knowledge Management', 'Productivity', 'Political Consulting', 'Fact & Data Research', 'Thematic Research', 'Engineering Mindset']
        },
        cta: {
            heading: 'Let’s build something meaningful.',
            text: 'Whether you have a concrete engineering project, a digital transformation initiative, or simply want to exchange ideas on the future of industrial automation, I’m always open to connecting. Based in South Tyrol, working internationally.'
        },
        contact: {
            heading: 'Start a Conversation',
            nameLabel: 'Your Name',
            namePh: 'Full Name',
            emailLabel: 'Email Address',
            emailPh: 'name@company.com',
            msgLabel: 'Message',
            msgPh: 'How can I help?',
            submit: 'Send Message'
        },
        footer: {
            availability: 'Available for projects and collaborations in Merano, South Tyrol and beyond.',
            location: 'Merano (BZ), South Tyrol, Italy · daniel.karasani@gmail.com · Phone number on request',
            tagline: 'Designed & Engineered for Performance.',
            copyright: 'Built by Daniel Karasani &copy; 2026. All rights reserved.',
            privacyBtn: 'Privacy & Legal Notice',
            emailLabel: 'Email',
            betaLabel: 'Beta Lab'
        },
        privacyPage: {
            tagline: 'Transparency & Data Protection · GDPR (EU) 2016/679',
            h1: 'Privacy & Legal Notice',
            quote: 'Information on data processing in accordance with the General Data Protection Regulation (EU 2016/679) and applicable Italian law.',
            intro: 'This personal portfolio documents engineering work, academic projects, and technical research without advertising trackers or commercial user profiling.',
            sections: [
                {
                    title: '1. Data Controller / Site Owner',
                    body: '<p>Daniel Karasani, Merano (BZ), South Tyrol, Italy. Email: <a href="mailto:daniel.karasani@gmail.com">daniel.karasani@gmail.com</a>.</p>'
                },
                {
                    title: '2. Static Hosting &amp; Server Logs (GitHub Pages)',
                    body: '<p>This static website is hosted on <strong>GitHub Pages</strong> (GitHub, Inc., 88 Colin P Kelly Jr St, San Francisco, CA 94107, USA). When pages are requested, technical connection data (such as IP address, timestamp, requested URL, and user agent) may be temporarily processed in server access logs solely to ensure security, availability, and operational stability (Art. 6(1)(f) GDPR).</p>'
                },
                {
                    title: '3. Cookieless Web Analytics (GoatCounter)',
                    body: '<p>To understand aggregate traffic without tracking individuals, this website uses privacy-friendly, cookieless <strong>GoatCounter</strong> analytics. No personal tracking cookies, advertising profiles, or cross-site identifiers are stored or read on your device.</p>'
                },
                {
                    title: '4. Contact Form (Web3Forms)',
                    body: '<p>Messages submitted voluntarily through the homepage contact form (name, email address, and message) are transmitted over encrypted HTTPS via <strong>Web3Forms</strong> solely to respond to your enquiry (Art. 6(1)(b) and Art. 6(1)(f) GDPR) and are never sold or shared with third parties for marketing.</p>'
                },
                {
                    title: '5. Fonts &amp; Third-Party Links',
                    body: '<p>Display and body typefaces (<code>Inter</code> and <code>Outfit</code>) are hosted on this website itself; no connection to Google Fonts is made. Articles and case studies are pre-rendered as static pages, so no script libraries are loaded from third-party CDNs. External links (such as LinkedIn, GitHub, and certificates on pCloud) lead to independent platforms governed by their own privacy policies.</p>'
                },
                {
                    title: '6. Browser Local Storage &amp; Service Worker Cache',
                    body: '<p>Your interface preferences (light/dark theme, preferred language, and visual-effects mode) remain strictly on your device inside <code>localStorage</code> and <code>sessionStorage</code>, alongside a local Service Worker offline asset cache.</p>'
                },
                {
                    title: '7. Your Rights Under GDPR (Art. 15-21)',
                    body: '<p>Under Articles 15-21 of the GDPR, you have the right to request access to, rectification or erasure of, or restriction of processing regarding personal data you may have submitted by contacting <a href="mailto:daniel.karasani@gmail.com">daniel.karasani@gmail.com</a>, as well as the right to lodge a complaint with the competent Italian supervisory authority (<em>Garante per la protezione dei dati personali</em>).</p>'
                },
                {
                    title: '8. Trademarks &amp; Logos',
                    body: '<p>Company, university and product names and logos shown on this website are trademarks or registered trademarks of their respective owners. They are used only to identify the employers, places of study and tools named in my CV. Their use does not imply a partnership with, or an endorsement by, the owners. If you own a mark and would like it changed or removed, please write to <a href="mailto:daniel.karasani@gmail.com">daniel.karasani@gmail.com</a>.</p>'
                }
            ],
            ctaHome: 'Back to Home',
            ctaContact: 'Get in Touch'
        },
        aboutPage: {
            h1: 'The Architecture of My Career',
            blocks: [
                {
                    title: 'My Engineering Philosophy',
                    body: 'I thrive at the crossroads of electronics, digitalisation, and economics. While I love the deep technical challenges of routing custom PCBs, programming PLCs, and writing embedded code, my ultimate goal is systemic efficiency. I approach every project, from a single sensor module to an enterprise-wide EAM rollout, with the same question: <em>How does this create measurable value for the business?</em>'
                },
                {
                    title: 'Four Years in Industry (2021-2025)',
                    body: 'Over four years at Dr. Schär, beginning with a one-year technical project internship (2021-2022) followed by three years as a dual-study employee (2022-2025), I balanced the trilingual engineering curriculum at unibz with technical project management and global production engineering. That combination forced me to connect classroom theory directly to international manufacturing lines: consolidating cross-plant master data, authoring technical specifications, building PowerBI dashboards, and rolling out maintenance software across sites.'
                },
                {
                    title: 'Research, Facts & Public Policy',
                    body: 'I like to go deep into a topic: collect data and statistics, trace claims back to their sources, and work out what is actually true. I care just as much about passing the result on correctly and completely, so that others can form their own opinion. Italian politics is a subject I follow especially closely. This is what I mean by political consulting: thorough, source-based research as a foundation for better decisions.'
                },
                {
                    title: 'Current Focus & Next Chapter',
                    body: 'I am currently dedicated full-time to completing my Bachelor of Science (B.Sc., Class L-09) in Industrial & Mechanical Engineering with a major in Automation at the Free University of Bolzano, with expected graduation in <strong>March 2027 (Spring 2027)</strong>. My thesis investigates how Augmented Reality, AI, and Condition Monitoring can work together to reduce unplanned downtime in industrial maintenance. Looking ahead, I plan to pursue a Master’s degree in <strong>Industrial Engineering &amp; Management (Wirtschaftsingenieurwesen)</strong> at <strong>TU Wien (Vienna)</strong> starting in 2027 (by Autumn 2027 at the latest).'
                }
            ],
            ctaContact: 'Get in Touch',
            ctaTimeline: 'View Full Experience'
        },
        airPage: {
            tagline: 'TFO Merano Matura Project · Oct 2020 - May 2021',
            h1: 'Air Analyser: Precision Indoor Air Quality Monitoring',
            quote: '“Jetzt wird’s angezeigt!” (Now it’s displayed!)',
            specs: [
                { label: 'Microcontroller', value: 'NXP MC9S08AW32' },
                { label: 'Firmware', value: 'Assembler' },
                { label: 'Buses', value: 'I2C · SPI · UART' },
                { label: 'Prototype BOM', value: '€258.27' },
                { label: 'R&D Effort', value: '192 Hours' }
            ],
            intro: 'The genesis of the Air Analyser was driven by the COVID-19 lockdowns, a period that highlighted how critically indoor air quality affects concentration and health. Too often, health-damaging indoor habits persist simply because poor air remains invisible. The goal was a standalone station that measures key air parameters and displays them clearly, so that the invisible becomes tangible and actionable.',
            s1Title: 'System Architecture & Hardware Design',
            s1Text: 'To optimise component layout, airflow, and serviceability, the hardware architecture was split into two custom-routed EAGLE PCBs connected via ribbon cable:',
            s1List: [
                '<strong>Main Board:</strong> Houses the NXP microcontroller, dual linear voltage regulators (LM1117 5V and 3.3V), and the primary industrial sensor array.',
                '<strong>HMI Board:</strong> Integrates the 2.8-inch SPI TFT colour display, tactile control switches, backlight potentiometer, a 90 dB piezo alarm buzzer for threshold warnings, and status LEDs.'
            ],
            s2Title: 'Original Hardware Photos & EAGLE Documentation',
            galleryHint: 'Extracted directly from the 2021 Matura project documentation. Click any figure to inspect in full resolution.',
            gallery: [
                { src: 'images/air-analyzer-real-front.webp', w: 642, h: 560, cad: false, alt: 'Air Analyser prototype powered on showing live 2.8-inch TFT boot screen and status LEDs', cap: 'Prototype · Live TFT & Status LEDs' },
                { src: 'images/air-analyzer-real-angle.webp', w: 620, h: 640, cad: false, alt: 'Three-quarter perspective of the finished Air Analyser enclosure showing DC power jack and controls', cap: 'Enclosure Perspective & Power Input' },
                { src: 'images/air-analyzer-real-pcb-main.webp', w: 1280, h: 1296, cad: true, alt: 'Custom two-layer Main Board V2.0 PCB layout designed in Autodesk EAGLE with NXP MC9S08AW32 and Sensirion sensor headers', cap: 'Main Board V2.0 PCB (Autodesk EAGLE)' },
                { src: 'images/air-analyzer-real-pcb-hmi.webp', w: 1280, h: 1289, cad: true, alt: 'Custom HMI Board V2.0 PCB layout in Autodesk EAGLE with 2.8-inch TFT interface, 7 buttons, LEDs, and custom silkscreen', cap: 'HMI Board V2.0 PCB & Silkscreen' },
                { src: 'images/air-analyzer-real-schematic.webp', w: 1440, h: 995, cad: true, alt: 'Autodesk EAGLE circuit schematic (Sheet 3/3) detailing SHT85, MPL3115A2, KY-037, SGP30, SPS30, and AD8615 Op-Amp conditioning', cap: 'Sensor Array & AD8615 Schematic (3/3)' },
                { src: 'images/air-analyzer-real-block-diagram.webp', w: 1135, h: 893, cad: true, alt: 'System power and signal architecture block diagram from 9V input through LM1117 5V/3.3V regulators to MCU and HMI peripherals', cap: 'System Power & Signal Block Diagram' },
                { src: 'images/air-analyzer-real-program-flow.webp', w: 605, h: 1503, cad: true, alt: 'Program structure drawn as a flow chart: start, indicator LEDs, button routine, sensor reading, TFT routine, other', cap: 'Program Flow (planned structure)' },
                { src: 'images/air-analyzer-real-spi-code.webp', w: 1438, h: 924, cad: true, alt: 'Assembler excerpt with the SPI interrupt routine and the send routines for TFT commands and data', cap: 'Assembler: SPI Routines for the TFT' },
                { src: 'images/air-analyzer-real-enclosure-sketch.webp', w: 1540, h: 1408, cad: true, alt: 'Hand-drawn enclosure sketch with dimensions in inches and millimetres', cap: 'Hand Sketch of the Enclosure' }
            ],
            s3Title: 'Industrial-Grade Sensor Array',
            s3List: [
                '<strong>Sensirion SPS30:</strong> MCERTS-certified optical particulate matter sensor using laser scattering for highly accurate PM2.5 fine dust measurement.',
                '<strong>Sensirion SGP30:</strong> Multi-pixel CMOSens&reg; gas sensor tracking Total Volatile Organic Compounds (TVOC) and equivalent CO<sub>2</sub> (eCO<sub>2</sub>).',
                '<strong>Sensirion SHT85:</strong> High-precision digital temperature and relative humidity sensor communicating over I2C with ±1.5% RH and ±0.1 °C accuracy.',
                '<strong>Freescale/NXP MPL3115A2:</strong> Piezoresistive absolute barometric pressure sensor with integrated altitude calculation over I2C.',
                '<strong>Grove Luminance Sensor:</strong> Measures ambient light intensity, paired with a custom-calculated Rail-to-Rail operational amplifier (AD8615) scaling the 2.3V output cleanly to 5V logic.',
                '<strong>KY-037 Acoustic Sound Sensor:</strong> Ambient noise monitoring module providing both analogue signal output and threshold-triggered digital detection.'
            ],
            s4Title: 'Embedded Software & Protocol Integration',
            s4Text: 'The device firmware for the Freescale/NXP MC9S08AW32 was written in Assembler, without a high-level language, for direct control of timing and hardware:',
            s4List: [
                '<strong>Modular Architecture:</strong> Separate modules for hardware initialisation, indicator LEDs, button handling, buzzer, and TFT graphics.',
                '<strong>Interfaces:</strong> The boards provide I2C, UART, and SPI on a single 8-bit MCU; the display is driven over SPI.',
                '<strong>Project Status (May 2021):</strong> LEDs, buttons, buzzer, and display worked in Assembler. The complete system, sensors included, ran only with an Arduino and its ready-made libraries. Reading the sensors in Assembler was not finished by the end of the school year: COVID-19 restrictions cut laboratory hours, which limited testing of the PCBs and left some faults unresolved.',
                '<strong>Oscilloscope Debugging:</strong> Resolved a critical TFT startup fault by probing the SPI clock line. An excessive baud rate clipped the 5V signal to 3V, which was fixed by reconfiguring the internal clock prescaler.'
            ],
            s5Title: 'Commercial Viability & Project Management',
            s5Text: 'Executed under formal engineering project management using Gantt schedules, milestones, and defined Work Packages (WPs):',
            s5List: [
                '<strong>Bill of Materials (BOM):</strong> Single-unit prototype component cost totalled approximately <strong>€258.27</strong>.',
                '<strong>Logged Engineering Effort:</strong> Development, assembly, firmware, and documentation required exactly <strong>192 documented hours</strong>.',
                '<strong>Scale Economics:</strong> Total Unit #1 R&amp;D cost was calculated at <strong>€3,854.77</strong>, with scaling projections demonstrating steep per-unit cost reduction at 1,000+ units.'
            ],
            docLabel: 'Full documentation (62 pages, German) · available on request',
            docRequest: 'Ask for the Documentation'
        },
        blogPage: {
            tagline: 'Engineering Insights & Research',
            h1: 'The Logic Log',
            quote: 'Documenting the intersection of industrial systems, hardware, and strategy.',
            filterAria: 'Filter articles by category',
            filters: [
                { val: 'all', label: 'All Posts' },
                { val: 'Engineering & Research', label: 'Engineering & Research' },
                { val: 'General Topics', label: 'General Topics' }
            ],
            searchAria: 'Search blog articles',
            searchPh: 'Search articles...',
            sortLabel: 'Sort by:',
            sorts: [
                { val: 'default', label: 'Default' },
                { val: 'newest', label: 'Newest First' },
                { val: 'oldest', label: 'Oldest First' },
                { val: 'az', label: 'Alphabetical (A-Z)' },
                { val: 'za', label: 'Alphabetical (Z-A)' }
            ],
            listHeading: 'All Articles',
            readCta: 'Read Article',
            backCta: 'All Articles'
        }
    },

    // ========================================================================
    // GERMAN (FORMAL SIE)
    // ========================================================================
    de: {
        lang: 'de',
        suffix: '-de',
        ogLocale: 'de_DE',
        ogAlternates: ['en_GB', 'it_IT'],
        skipLink: 'Zum Hauptinhalt springen',
        preloaderText: 'ENGINEERING-SYSTEM WIRD INITIALISIERT...',
        navAria: 'Hauptnavigation',
        searchAria: 'Website durchsuchen (Strg+K)',
        fxAria: 'Visuelle Effekte umschalten (Voll / Minimal)',
        themeAria: 'Licht- und Dunkelmodus umschalten',
        menuAria: 'Navigationsmenü umschalten',
        backToTopAria: 'Nach oben scrollen',
        highlightsAria: 'Kernfakten',
        langAria: {
            en: 'Sprache auf Englisch umstellen',
            de: 'Sprache auf Deutsch umstellen',
            it: 'Sprache auf Italienisch umstellen'
        },
        nav: {
            about: 'Über mich',
            projects: 'Projekte',
            experience: 'Erfahrung',
            education: 'Ausbildung',
            skills: 'Kompetenzen',
            blog: 'Blog',
            contact: 'Kontakt'
        },
        pages: {
            index: {
                file: 'index-de.html',
                canonical: `${SITE_URL}/index-de.html`,
                title: 'Daniel Karasani | Portfolio: Industrie- und Maschineningenieurwesen',
                description: 'Portfolio von Daniel Karasani, Student des Industrie- und Maschineningenieurwesens (Automation) an der unibz mit Fokus auf Prozessoptimierung, digitale Transformation, EAM-Systeme und Datenanalyse.'
            },
            about: {
                file: 'about-de.html',
                canonical: `${SITE_URL}/about-de.html`,
                title: 'Über Daniel Karasani | Ingenieurphilosophie & Duales Studium',
                description: 'Erfahren Sie mehr über Daniel Karasanis Ingenieurphilosophie, seine vierjährige Industriepraxis bei unibz und Dr. Schär (1 Jahr Praktikum + 3 Jahre duales Studium) sowie seine aktuelle Abschlussarbeit zu AR & KI in der Instandhaltung.'
            },
            air: {
                file: 'air-analyzer-de.html',
                canonical: `${SITE_URL}/air-analyzer-de.html`,
                title: 'Air Analyzer Fallstudie | Daniel Karasani',
                description: 'Eigenständig entwickelter Prototyp einer Raumluftqualitäts-Messstation mit zwei EAGLE-Leiterplatten, Sensirion-Industriesensoren und Assembler-Firmware für NXP.'
            },
            blog: {
                file: 'blog-de.html',
                canonical: `${SITE_URL}/blog-de.html`,
                title: 'Das Logik-Logbuch | Engineering-Blog von Daniel Karasani',
                description: 'Technische Einblicke, Forschung zur industriellen Instandhaltung und praxisnahe digitale Werkzeuge von Daniel Karasani.'
            },
            privacy: {
                file: 'privacy-de.html',
                canonical: `${SITE_URL}/privacy-de.html`,
                title: 'Datenschutz & Rechtliche Hinweise | Daniel Karasani',
                description: 'Datenschutzhinweise gemäß DSGVO (EU 2016/679) zu GitHub Pages, cookie-freier GoatCounter-Analyse, Web3Forms-Kontaktformular und lokalem Browserspeicher.'
            }
        },
        hero: {
            tagline: 'Student des Industrie- & Maschineningenieurwesens (Automation) @ unibz',
            h1Line1: 'Systeme entwickeln.',
            h1Line2: 'Realität optimieren.',
            rotatorSr: 'Schwerpunkte: Industrielle Systeme automatisieren, Prozesse nachhaltig optimieren, Digitale Transformation gestalten, Anlagendaten in Mehrwert verwandeln, Technik und Wirtschaft verbinden.',
            rotatorInitial: 'Industrielle Systeme automatisieren.',
            pillars: ['Prozessoptimierung', 'Digitale Transformation', 'Datenanalyse', 'Technik & Wirtschaft verbinden'],
            quote: '„Fortschritt beginnt im Kopf und zeigt sich in der Leistung.“',
            intro: 'Ich bewege mich an der Schnittstelle von Elektronik, Digitalisierung und Wirtschaft. Ich schätze die technische Herausforderung von Schaltkreisen, Automatisierung und Code und verliere dabei nie die unternehmerische Realität aus den Augen.',
            ctaExp: 'Erfahrung ansehen',
            ctaContact: 'Kontakt aufnehmen',
            cvLabel: 'Lebenslauf (PDF)',
            cvAvail: 'auf Anfrage erhältlich',
            cvRequest: 'Lebenslauf anfragen',
            siteUpdated: 'Website: Stand Dez. 2026'
        },
        highlights: [
            { value: '4 Jahre', label: 'Dr. Schär (1 J. Praktikum + 3 J. Duales Studium)' },
            { value: 'B.Sc. L-09', label: 'Industrie- & Maschineningenieurwesen (Automation)' },
            { value: 'DE · IT · EN', label: 'Deutsch Muttersprache · Italienisch C1 · Englisch C1' },
            { value: '9 Nachweise', label: 'Sprach-, KI-, IT- & Arbeitssicherheits-Zertifikate' }
        ],
        about: {
            heading: 'Wer ich bin',
            p1: 'Mich hat schon immer fasziniert, wie Dinge funktionieren. Doch noch mehr treibt mich die Frage an, wie man sie besser machen kann. Als angehender Ingenieur betrachte ich die Welt mit analytischer Neugier und verankere meine Ideen in pragmatischer Umsetzung.',
            p2: 'Für mich bedeutet Innovation nicht, die Vergangenheit zu ignorieren, sondern auf ihr aufzubauen. Ich bemühe mich, die Geschichte eines Systems zu verstehen, um meine Energie gezielt auf Lösungen zu richten, die reale Probleme lösen und echten Mehrwert schaffen.',
            statement: '„Ich glaube, dass exzellentes Engineering nicht nur die Technologie vorantreibt, sondern das gesamte Unternehmen.“',
            focusHeading: 'Fachliche Schwerpunkte',
            focusPillars: [
                { icon: 'cog', title: 'Industrieingenieurwesen' },
                { icon: 'trend', title: 'Wirtschaftsanalyse & Strategieentwicklung' },
                { icon: 'sliders', title: 'Prozessoptimierung & Digitale Transformation' },
                { icon: 'book', title: 'Wissensmanagement' },
                { icon: 'landmark', title: 'Politikberatung' },
                { icon: 'fileSearch', title: 'Fakten-, Daten- & Themenrecherche' }
            ],
            cta: 'Vollständige Story lesen'
        },
        projects: {
            heading: 'Ausgewählte Projekte',
            lead: 'Von Assembler-Embedded-Hardware und IEC-61131-3-SPS-Robotik über 3D-Fabrikplanung und FTS-Intralogistik bis zur industriellen AR-Forschung.',
            spotlight: {
                kicker: 'Aktuelles Projekt',
                title: 'Octapse: Local-First-Notizen & Aufgaben',
                status: 'In aktiver Entwicklung · Noch kein öffentlicher Download',
                desc: 'Eine App für Notizen und Aufgaben unter Linux und Android, die alles als einfache Markdown-Dateien in einem frei gewählten Ordner speichert. Kein Konto, funktioniert offline.',
                role: '<strong>Meine Rolle:</strong> Idee und Ausrichtung stammen von mir. Ich entscheide, was die App können soll und welchen Regeln sie folgt; der Code entsteht mit einem KI-Programmierassistenten.',
                chips: ['Tauri 2', 'Rust', 'Svelte 5', 'SQLite FTS5'],
                caseHref: 'octapse-de.html',
                caseLabel: 'Fallstudie lesen',
                siteHref: 'https://octapse-site.octapse.workers.dev/de',
                siteLabel: 'Octapse-Website'
            },
            items: [
                {
                    slides: AIR_SLIDES,
                    tagline: 'Hardware & Embedded · Okt. 2020 - Mai 2021',
                    title: 'Air Analyzer: Präzise Raumluft',
                    desc: 'Von Grund auf entwickelter Prototyp einer Raumluftqualitäts-Messstation mit zwei eigenen EAGLE-PCBs, MCERTS-Feinstaub- & Gassensoren sowie Assembler-Firmware für den NXP MC9S08AW32.',
                    chip: 'Assembler · EAGLE · I2C/SPI',
                    linkHref: 'air-analyzer-de.html',
                    linkLabel: 'Fallstudie ansehen',
                    external: false
                },
                {
                    slides: AR_SLIDES,
                    tagline: 'Bachelorarbeit · Forschung',
                    title: 'AR in der Instandhaltung',
                    desc: 'Untersuchung der digitalen Transformation in der Lebensmittelproduktion: Entwicklung eines Rahmenwerks zur Integration von Augmented Reality, KI und Zustandsüberwachung zur Reduktion ungeplanter Ausfallzeiten.',
                    chip: 'AR · KI · Smart Maintenance',
                    linkHref: 'ar-maintenance-de.html',
                    linkLabel: 'Beitrag lesen',
                    external: false
                },
                {
                    slides: VGR_SLIDES,
                    tagline: 'Industrieautomation · Juli 2024 · Einzelmodul',
                    title: '3-Achs-Vakuum-Sauggreifer (SPS)',
                    desc: 'Modulare IEC-61131-3-Steuerung (FUP/FBD) für eine 24V-Fischertechnik-VGR-Station: Homing-Referenzierung, Encoder/PWM-Regelkreis mit Z-Vorrang-Kollisionsschutz und 3/2-Wege-Ventil.',
                    chip: 'IEC 61131-3 · FBD · Encoder/PWM',
                    linkHref: 'vgr-plc-automation-de.html',
                    linkLabel: 'Fallstudie ansehen',
                    external: false
                },
                {
                    slides: IKEA_SLIDES,
                    tagline: 'Fabrikplanung · Juni 2024',
                    title: 'IKEA-ALVE: Werk & visTABLE-Layout',
                    desc: 'Europäische 30-Jahres-Standortanalyse, 5-Stationen-Montageaustaktung (LCR vs. LNFT), Kanban/CONWIP-Regelkreise, quantitative Cobot-Ablehnung sowie 3D-Fabriklayout in visTABLE mit CRAFT & ALDEP.',
                    chip: 'visTABLE · CRAFT/ALDEP · Lean',
                    linkHref: 'ikea-vistable-factory-de.html',
                    linkLabel: 'Fallstudie ansehen',
                    external: false
                },
                {
                    bgImg: 'images/duka-intralogistics-architecture.svg',
                    tagline: 'Industry Challenge duka AG · Jan. 2024',
                    title: 'FTS-Intralogistik im Warenausgang',
                    desc: 'Hybrides Konzept mit 2 Gegengewichts-FTS ohne Radarme und erweiterten Rollenbahnen für 25 Paletten/h, per AutoCAD-Wegzeitstudie validiert (81,1 s vs. 2,4 Min. Takt; ~36 % 3-Jahres-ROI).',
                    chip: 'FTS/AGV · AutoCAD · Intralogistik',
                    linkHref: 'duka-intralogistics-de.html',
                    linkLabel: 'Fallstudie ansehen',
                    external: false
                },
                {
                    slides: PPS_SLIDES,
                    tagline: 'Produktionsplanung · Mai 2023',
                    title: 'Konditorei MAX: PPS-Tool (Excel/VBA)',
                    desc: 'Integriertes 19-Blätter-Werkzeug mit 65 Diagrammen, 6-Saison-Prognose, 95-%-Servicegrad-Sicherheitsbestand (z = 1,645), standardisierten Rüstkosten und EOQ-Losgrößen über 12 Artikel.',
                    chip: 'Excel · VBA · EOQ & Prognose',
                    linkHref: 'pps-konditorei-max-de.html',
                    linkLabel: 'Fallstudie ansehen',
                    external: false
                }
            ]
        },
        experience: {
            heading: 'Berufserfahrung',
            trademarkNote: 'Namen und Logos gehören ihren jeweiligen Inhabern und dienen nur zur Bezeichnung meiner Arbeitgeber und Ausbildungsstätten.',
            trademarkLink: 'Markenhinweis',
            lead: 'Vier Jahre Industriepraxis bei Dr. Schär (1 Jahr Praktikum + 3 Jahre berufsbegleitendes duales Studium), kombiniert mit digitaler kaufmännischer Verwaltung im Familienbetrieb und technischen Fachpraktika.',
            schaer: {
                totalDates: 'Juli 2021 - Juli 2025 · 4 Jahre (1 J. Praktikum + 3 J. Duales Studium)',
                roles: [
                    {
                        title: 'Global Production Engineer',
                        badges: ['Duales Studium', 'Vor Ort'],
                        meta: 'Juni 2023 - Juli 2025 (2 Jahre 2 Monate) · Burgstall, Südtirol, Italien',
                        bullets: [
                            'Maßgebliche Mitwirkung an der werksübergreifenden Implementierung der Instandhaltungssoftware (EAM) durch eigenständige Konsolidierung der Stammdaten.',
                            'Übernahme der Daten aus dem bisherigen System Microsoft Dynamics NAV in IFS Ultimo: Export, Aufbereitung und Import mit umfangreichen Excel-Dateien und SQL.',
                            'Erweiterung von Ultimo um zusätzliche Prozesse und Funktionen sowie laufende Fehlerbehebung und Anpassung von Workflows gemeinsam mit dem Ultimo-Support.',
                            'Erhebung und Konsolidierung der CO₂- und Verbrauchsdaten (Strom, Wasser, Energie, Abfälle) aller Produktionsstandorte in Vertretung einer Stelle in der Abteilung.'
                        ],
                        moreLabel: '5 weitere Aufgabenbereiche anzeigen (9 gesamt)',
                        moreBullets: [
                            'Entwicklung von Anwenderdokumentationen und Video-Tutorials zur Steigerung der Nutzerakzeptanz und Anwendungseffizienz.',
                            'Erstellung der Layouts von Produktionslinien und Maschinen für die visuelle Darstellung im Instandhaltungssystem.',
                            'Kennzeichnung der Maschinen im Werk Leifers mit Ultimo-QR-Etiketten, damit sie direkt mit der Smartphone-App gescannt werden können.',
                            'Manuelle Bestandsaufnahme im Lager des Werks Burgstall und später in Leifers, mit Korrektur der Bestände vor Ort und im System.',
                            'Integrale Unterstützung des Fachbereichs bei operativen und organisatorischen Projektaufgaben.'
                        ],
                        skills: ['EAM-Software (IFS Ultimo)', 'Datenmigration', 'SQL', 'Microsoft Dynamics NAV', 'Stammdaten', 'CO₂- & Verbrauchsdaten', 'Bestandsführung', 'Technische Dokumentation']
                    },
                    {
                        title: 'Global Technical Project Manager',
                        badges: ['Duales Studium', 'Vor Ort'],
                        meta: 'Jan. 2023 - Juni 2023 (6 Monate) · Burgstall, Südtirol, Italien',
                        bullets: [
                            'Verantwortlich für technische Projekte im internationalen Umfeld der Lebensmittelindustrie.'
                        ],
                        skills: ['Technisches Projektmanagement', 'MS Office 365', 'Microsoft PowerPoint']
                    },
                    {
                        title: 'Corporate Technical Project Manager',
                        badges: ['Duales Studium', 'Vor Ort'],
                        meta: 'Juli 2022 - Dez. 2022 (6 Monate) · Burgstall, Südtirol, Italien',
                        bullets: [
                            'Mitarbeit bei hochprioritären, gruppenübergreifenden Investitionsprojekten für alle Werke sowie Erstellung des Pflichtenhefts Technik für technische Anlagen.',
                            'Technische und organisatorische Betreuung der werksübergreifenden Einführung der Wartungs- und Instandhaltungssoftware.',
                            'Betreuung datengesteuerter Entscheidungsprozesse in der Produktion sowie Pflege interner PowerBI-Dashboards.',
                            'Aufzeigen von Leistungsoptimierungen und Erarbeiten von Investitionsvorschlägen für Automatisierung und Rationalisierung.'
                        ],
                        moreLabel: '6 weitere Aufgabenbereiche anzeigen (10 gesamt)',
                        moreBullets: [
                            'Erstellen werksübergreifender Technik-Richtlinien sowie Standardisierung und Weiterentwicklung von Technologien zwischen Werken.',
                            'Optimieren und Stabilisieren von Prozessen im Auftrag des jeweiligen Werksleiters.',
                            'Steuern von Technologie-Projekten mithilfe firmeninterner Projektmanagement-Instrumente.',
                            'Regelmäßiges Reporting zu Projektstatus und Fortschritt an Vorgesetzte.',
                            'Mitwirken beim technischen Einkauf und Abstimmung technischer Anforderungen.',
                            'Unterstützung bei der Prüfung und Freigabe von Rechnungen.'
                        ],
                        skills: ['PowerBI', 'EAM-Software', 'Analytische Fähigkeiten', 'Pflichtenheft Technik', 'Microsoft Dynamics NAV']
                    },
                    {
                        title: 'Corporate Technical Project Intern',
                        badges: ['Praktikum', 'Hybrid'],
                        meta: 'Juli 2021 - Juni 2022 (1 Jahr) · Burgstall, Südtirol, Italien',
                        bullets: [
                            'Mitarbeit bei der Implementierung und Datenkonsolidierung einer standortübergreifenden Instandhaltungssoftware mit Schwerpunkt Ersatzteilwesen.',
                            'Optimierung verschiedener Standard-Dokumente durch Integration von Formular-Steuerelementen.',
                            'Unterstützung der Fachabteilung in der operativen Projektarbeit.'
                        ],
                        skills: ['EAM-Software', 'Ersatzteilwesen', 'Microsoft Office', 'Visual Basic / VBA']
                    }
                ],
                reference: {
                    badge: 'Offizielles Arbeitszeugnis · Verifizierte Referenz',
                    period: 'Berufsbegleitendes Studium: Juli 2022 - Juli 2025',
                    quote: '„Er arbeitete stets sehr selbstständig, strukturiert sowie sorgfältig und erzielte durchweg exzellente Ergebnisse. Mit seinem proaktiven Engagement trug er maßgeblich zur erfolgreichen Weiterentwicklung unserer technischen Prozesse bei. Er hat die ihm übertragenen Aufgaben stets zu unserer vollsten Zufriedenheit erledigt. Sein Verhalten gegenüber Vorgesetzten und Kollegen war jederzeit vorbildlich.“',
                    originalNote: 'Originalauszug aus dem qualifizierten Arbeitszeugnis („Als Referenz stehen wir jederzeit gerne zur Verfügung“).',
                    source: 'Dr. Schär AG · Burgstall (IT), Juni 2025',
                    availability: 'Vollständiges Zeugnis sowie Referenzkontakt auf Anfrage gerne verfügbar.'
                }
            },
            idal: {
                datePrefix: 'Feb. 2022 - Heute',
                durationFallback: '4 Jahre 10 Monate',
                company: 'IDAL BAU des Karasani Fatos',
                role: 'Administrative Büroassistenz in der Verwaltung',
                badges: ['Teilzeit', 'Familienbetrieb'],
                meta: 'Meran, Südtirol, Italien',
                intro: 'Administrative Büroassistenz im Familienunternehmen (Einzelunternehmen im Baugewerbe) zur effizienten digitalen Abwicklung aller Büroprozesse.',
                bullets: [
                    'Unterstützung der täglichen administrativen Abläufe eines selbstständigen Bauunternehmens für reibungslose Arbeitsprozesse.',
                    'Erstellung und Versand von Angeboten, Preiskalkulationen und Rechnungen mit MS Office 365 zur Sicherung hoher Dokumentenqualität.',
                    'Verfassen und Verwalten der E-Mail-Kommunikation mit Kunden, Lieferanten und Partnern.',
                    'Aktives digitales und physisches Dateimanagement für Verträge, Belege und Projektunterlagen.',
                    'Unterstützung bei computerbasierten und digitalen Büroabläufen zur Effizienzsteigerung im Ein-Personen-Betrieb.',
                    'Terminkoordination sowie laufende Kundenbetreuung für nachhaltige Kundenzufriedenheit.'
                ],
                skills: ['Microsoft Office 365', 'Digitale Büroabläufe', 'Preiskalkulation', 'Kundenkommunikation']
            },
            traineeships: {
                dates: 'Juli 2019 - Aug. 2020',
                heading: 'Technische Praktika',
                zoeschg: {
                    title: 'Elektrotechniker (Praktikum) | Zoeschg GmbH (Electric Innovation)',
                    badges: ['Praktikum', 'Vor Ort'],
                    meta: 'Juli 2020 - Aug. 2020 (2 Monate) · Meran, Südtirol, Italien',
                    bullets: [
                        'Wartung und Instandhaltung von Elektroanlagen im Wohn- und Gewerbebereich.',
                        'Installation von intelligenten Beleuchtungssystemen.',
                        'Installation von elektrischen Ladestationen (E-Mobilität) sowie Mithilfe bei der Prüfung elektrischer Anlagen unter Fachaufsicht.',
                        'Praxiserfahrung im Umgang mit Werkzeugen, Sicherheitsvorschriften und technischen Baustellenabläufen.'
                    ],
                    skills: ['Elektroinstallation', 'Wartung Elektroanlagen', 'Intelligente Beleuchtung', 'E-Ladestationen'],
                    reference: {
                        badge: 'Offizielle Praktikumsbestätigung · Verifizierte Referenz',
                        period: 'Praktikum: 01.07.2020 - 31.08.2020',
                        quote: '„Herr Karasani erwies sich als sehr zuvorkommend, kollegial, pünktlich und sehr gewissenhaft und wir wünschen ihm für seine weitere berufliche Laufbahn alles Gute.“',
                        originalNote: 'Originalauszug aus der offiziellen Praktikumsbestätigung (Tätigkeitsbereich: Wartung der Elektroanlagen, Installation intelligenter Beleuchtungssysteme & elektrischer Ladestationen).',
                        source: 'Zoeschg GmbH - Srl · Meran (BZ), April 2021',
                        availability: 'Vollständige Praktikumsbestätigung auf Anfrage gerne verfügbar.'
                    }
                },
                frigotherm: {
                    title: 'Kältetechniker (Praktikum) | Frigotherm Ferrari GmbH/Srl',
                    badges: ['Praktikum', 'Vollzeit', 'Vor Ort'],
                    meta: 'Juli 2019 - Aug. 2019 (2 Monate) · Lana, Südtirol, Italien',
                    bullets: [
                        'Ganztägige Mitarbeit vorwiegend im Bereich Montage und Installation von Kühlanlagen.',
                        'Durchführung grundlegender Wartungs-, Service- und Fehlerbehebungsaufgaben.',
                        'Unterstützung der Techniker bei Systemdiagnosen und Komponentenaustausch.',
                        'Aufbau praxisnaher Grundlagen in Thermodynamik, Kältetechnik und HLK-Systemen.'
                    ],
                    skills: ['Kühlanlagenmontage', 'Mechanik', 'Elektroinstallation', 'Kälte- & Klimatechnik'],
                    reference: {
                        badge: 'Offizielle Arbeitsbestätigung · Verifizierte Referenz',
                        period: 'Vollzeitanstellung: 01.07.2019 - 31.08.2019',
                        quote: '„Er hat seine Arbeit immer zur vollsten Zufriedenheit der Vorgesetzten ausgeführt und war uns über die Sommermonate eine sehr gute Unterstützung.“',
                        originalNote: 'Originalauszug aus der offiziellen Arbeitsbestätigung (Haupttätigkeitsbereich: Montage von Kühlanlagen; ganztägige Anstellung).',
                        source: 'Frigotherm Ferrari Srl / GmbH · Lana (BZ), Mai 2020',
                        availability: 'Vollständige Arbeitsbestätigung auf Anfrage gerne verfügbar.'
                    }
                }
            }
        },
        education: {
            heading: 'Ausbildung & Qualifikationen',
            unibz: {
                name: 'Freie Universität Bozen (unibz)',
                faculty: 'Fakultät für Ingenieurwesen',
                facultyUrl: 'https://www.unibz.it/de/faculties/engineering/',
                dates: 'Sept. 2021 - vorauss. März 2027 · Duales Studium (Dr. Schär)',
                degree: '<strong>Bachelor of Science (B.Sc., Klasse L-09)</strong> in Industrie- und Maschineningenieurwesen.',
                detail: 'Dreisprachiges duales Studium (<em>Cooperative &amp; Work-Integrated Higher Education</em>) mit Studienzweig <strong>Industrielle Automatisierung</strong> und Fokus auf Industrie 4.0, verbunden mit 4 Jahren Industriepraxis bei <strong>Dr. Schär</strong> (1 Jahr Praktikum 2021-2022 + 3 Jahre berufsbegleitende Anstellung 2022-2025). Voraussichtlicher Abschluss: <strong>März 2027 (Frühjahr 2027)</strong>, gefolgt vom geplanten Masterstudium in <strong>Wirtschaftsingenieurwesen</strong> an der <strong>TU Wien</strong>.',
                courseworkTitle: 'Studieninhalte & Methoden',
                coursework: ['Automatisierungskomponenten', 'Verfahrenstechnik', 'Qualitätsmanagement & FMEA', 'Produktionsplanung & -steuerung', 'Lean Manufacturing', 'Produktions- & Anlagenmanagement', 'Produktionslogistik', 'Konstruktion & Werkstoffe', 'BWL & Marketing'],
                linkFaculty: 'Fakultät für Ingenieurwesen',
                linkVideo: 'Studiengangs-Video'
            },
            tfo: {
                name: 'TFO „Oskar von Miller“ Meran',
                faculty: 'Technologische Fachoberschule · Meran',
                dates: '2016 - 2021',
                degree: '<strong>Abitur / Staatliche Abschlussprüfung (Matura)</strong>',
                detail: 'Fachrichtung Elektrotechnik und Elektronik mit Schwerpunkt <strong>Elektronik</strong> und Vertiefung <strong>Robotik / Industrieinformatik</strong>.',
                courseworkTitle: 'Technische Hauptfächer',
                coursework: ['Elektronik', 'Automation', 'Projektierung elektr. Systeme', 'PCB-Design (EAGLE)', 'Informatik', 'Technisches Zeichnen', 'Angewandte Technologien', 'Physik, Recht & Wirtschaft'],
                linkProject: 'Air Analyzer Matura-Fallstudie ansehen'
            },
            certsHeading: 'Lizenzen & Zertifikate',
            verifyLabel: 'Nachweis anzeigen',
            idPrefix: 'Nachweis-ID:',
            issuedPrefix: 'Ausgestellt',
            certs: [
                { icon: 'globe', title: 'Englisch C1 Zertifizierung', issuer: 'Freie Universität Bozen (unibz)', date: 'Aug. 2025', id: 'QvtSslDJQVm-1PUg1i5puQ', url: 'https://bestr.it/award/show/QvtSslDJQVm-1PUg1i5puQ' },
                { icon: 'globe', title: 'IELTS Academic: Band 6.5', issuer: 'IELTS Official', date: 'Mai 2025', id: '', url: '' },
                { icon: 'globe', title: 'Zweisprachigkeitsnachweis C1 (Deutsch / Italienisch)', issuer: 'Autonome Provinz Bozen - Land Südtirol', date: 'Sept. 2023', id: '', url: '', onRequest: true },
                { icon: 'spark', title: 'Career Essentials in Generative AI', issuer: 'Microsoft & LinkedIn', date: 'Juni 2023', id: '', url: 'https://www.linkedin.com/learning/certificates/6bd8c3ec6b130cd04a8d83e5f5e0f8884868be1f4a182c84f0200d91ff7121a0/' },
                { icon: 'globe', title: 'Italienisch C1 Zertifizierung', issuer: 'Freie Universität Bozen (unibz)', date: 'März 2023', id: 'yWsoFiZRSviszT-v4Dv1kA', url: 'https://bestr.it/award/show/yWsoFiZRSviszT-v4Dv1kA' },
                { icon: 'car', title: 'Führerschein (Klasse B)', issuer: 'Ministero delle Infrastrutture e dei Trasporti', date: 'Okt. 2020', id: '', url: '' },
                { icon: 'shield', title: 'Spezifische Arbeitsschutzschulung (ATECO C, F, H, J)', issuer: 'Autonome Provinz Bozen - Land Südtirol', date: 'Jan. 2019', id: '', url: '' },
                { icon: 'monitor', title: 'ECDL: Europäischer Computerführerschein', issuer: 'AICA', date: 'Dez. 2018', id: '2304856', url: '' },
                { icon: 'shield', title: 'Arbeitsschutz: Grundausbildung (4 Stunden)', issuer: 'Autonome Provinz Bozen - Land Südtirol', date: 'Dez. 2017', id: '', url: '' }
            ]
        },
        skills: {
            heading: 'Technische Kompetenzen',
            moreLabel: '{n} weitere anzeigen',
            categories: [
                {
                    title: 'Engineering & Betrieb',
                    tags: ['Ingenieurwesen', 'Digitalisierung', 'Technisches Projektmanagement', 'Prozessoptimierung', 'Schlanke Produktion', 'Smart Manufacturing', 'FMEA', 'Technische Dokumentation', 'Wissensmanagement', 'Strategische Entwicklung']
                },
                {
                    title: 'Enterprise-Systeme & BI',
                    tags: ['PowerBI', 'IFS Ultimo (EAM)', 'Microsoft Dynamics (NAV / 365)', 'Datenanalyse', 'Excel & VBA', 'Datenbanken & Datenmigration', 'Bestands- & Lagerverwaltung', 'Microsoft Office 365', 'Datenschutz']
                },
                {
                    title: 'Software, CAD & Hardware',
                    tags: ['AutoCAD', 'ANSYS (Grundkenntnisse)', 'MSC Adams', 'visTABLE', 'Autodesk EAGLE (PCB)', 'Elektronik', 'Elektrotechnik', 'Maschinenbau', 'Elektroinstallation']
                },
                {
                    title: 'Automatisierung, Simulation & Code',
                    tags: ['MATLAB / Simulink', 'C# / Visual Basic', 'SQL', 'Arduino (C/C++)', 'Assemblersprache', 'Siemens Step 7 (SPS)', 'Siemens LOGO!', 'LTSpice', 'Maple', 'Markdown', 'Open-Source-Tools', 'Git', 'Visual Studio']
                },
                {
                    title: 'Analytik & Zusammenarbeit',
                    tags: ['Analytisches Problemlösen', 'Bereichsübergreifende Teamarbeit', 'Projektmanagement', 'Entscheidungsfähigkeit', 'Anpassungsfähigkeit', 'Kommunikation', 'Organisationsfähigkeit', 'Zeitmanagement']
                },
                {
                    title: 'Sprachen',
                    isLang: true,
                    tags: ['Deutsch (Muttersprache)', 'Italienisch (C1 · Zweisprachigkeitsnachweis Provinz Bozen)', 'Englisch (C1 · Sprachzertifikat unibz)']
                }
            ],
            verifiedTitle: 'Bestandene LinkedIn-Kenntnistests:',
            verifiedItems: ['C#', 'AutoCAD', 'Git', 'Microsoft PowerPoint']
        },
        expertise: {
            heading: 'Themenfelder & Expertise',
            moreLabel: '{n} weitere Themen anzeigen',
            tags: ['Industrieingenieurwesen', 'Automatisierung', 'Digitale Transformation', 'Innovation', 'Industrie 4.0 & 5.0', 'Künstliche Intelligenz', 'Prozessoptimierung', 'Datenanalyse', 'Produktionsprozesse', 'Lean Management', 'Kontinuierliche Verbesserung', 'Smart Maintenance', 'Augmented & Virtual Reality', 'Robotik', 'Nachhaltigkeit', 'Kreislaufwirtschaft', 'Neue Didaktiksysteme', 'Persönliches Wissensmanagement', 'Produktivität', 'Politikberatung', 'Fakten- & Datenrecherche', 'Themenrecherche', 'Engineering-Mindset']
        },
        cta: {
            heading: 'Lassen Sie uns gemeinsam Großes aufbauen.',
            text: 'Ob Sie ein konkretes Projekt planen, eine Initiative zur digitalen Transformation umsetzen oder sich über die Zukunft der industriellen Automatisierung austauschen möchten: Ich freue mich auf Ihre Kontaktaufnahme. Ansässig in Südtirol, international vernetzt.'
        },
        contact: {
            heading: 'Kontakt aufnehmen',
            nameLabel: 'Ihr Name',
            namePh: 'Vor- und Nachname',
            emailLabel: 'E-Mail-Adresse',
            emailPh: 'name@unternehmen.de',
            msgLabel: 'Ihre Nachricht',
            msgPh: 'Wie kann ich Ihnen weiterhelfen?',
            submit: 'Nachricht senden'
        },
        footer: {
            availability: 'Verfügbar für Projekte und Kooperationen in Meran, Südtirol und darüber hinaus.',
            location: 'Meran (BZ), Südtirol, Italien · daniel.karasani@gmail.com · Telefonnummer auf Anfrage',
            tagline: 'Entworfen und konstruiert für höchste Leistung.',
            copyright: 'Entwickelt von Daniel Karasani &copy; 2026. Alle Rechte vorbehalten.',
            privacyBtn: 'Datenschutz & Rechtliche Hinweise',
            emailLabel: 'E-Mail',
            betaLabel: 'Beta-Labor'
        },
        privacyPage: {
            tagline: 'Transparenz & Datenschutz · DSGVO (EU) 2016/679',
            h1: 'Datenschutz & Rechtliche Hinweise',
            quote: 'Informationen zur Datenverarbeitung gemäß Datenschutz-Grundverordnung (DSGVO / EU 2016/679) und anwendbarem italienischen Recht.',
            intro: 'Dieses persönliche Portfolio dokumentiert ingenieurtechnische Projekte und akademische Forschung ohne Werbe-Tracking oder kommerzielle Profilbildung.',
            sections: [
                {
                    title: '1. Verantwortlicher',
                    body: '<p>Daniel Karasani, Meran (BZ), Südtirol, Italien. Kontakt per E-Mail: <a href="mailto:daniel.karasani@gmail.com">daniel.karasani@gmail.com</a>.</p>'
                },
                {
                    title: '2. Statisches Hosting & Server-Protokolle (GitHub Pages)',
                    body: '<p>Diese statische Website wird über <strong>GitHub Pages</strong> (GitHub, Inc., 88 Colin P Kelly Jr St, San Francisco, CA 94107, USA) bereitgestellt. Beim Aufruf können technische Verbindungsdaten in Server-Logfiles (IP-Adresse, Zeitstempel, angeforderte Ressource, Browser-Kennung) verarbeitet werden, um Betriebssicherheit und Verfügbarkeit zu gewährleisten (Art. 6 Abs. 1 lit. f DSGVO).</p>'
                },
                {
                    title: '3. Cookie-freie Webanalyse (GoatCounter)',
                    body: '<p>Zur datenschutzfreundlichen Reichweitenmessung ohne Einzelpersonen-Tracking nutzt diese Website <strong>GoatCounter</strong>. Es werden keinerlei Analyse-Cookies, Werbeprofile oder geräteübergreifende Tracking-IDs gespeichert oder ausgelesen.</p>'
                },
                {
                    title: '4. Kontaktformular (Web3Forms)',
                    body: '<p>Wenn Sie über das Kontaktformular auf der Startseite freiwillig Angaben übermitteln (Name, E-Mail-Adresse, Nachricht), werden diese verschlüsselt über <strong>Web3Forms</strong> ausschließlich zur Bearbeitung Ihrer Anfrage weitergeleitet (Art. 6 Abs. 1 lit. b und f DSGVO) und niemals zu Werbezwecken an Dritte verkauft oder weitergegeben.</p>'
                },
                {
                    title: '5. Externe Webfonts & Drittanbieter-Links',
                    body: '<p>Die Schriften (<code>Inter</code> und <code>Outfit</code>) liegen auf dieser Website selbst; es wird keine Verbindung zu Google Fonts hergestellt. Artikel und Fallstudien werden als statische Seiten vorgerendert, sodass keine Skriptbibliotheken von Drittanbieter-CDNs geladen werden. Weiterführende Links (etwa zu LinkedIn, GitHub oder Zertifikaten auf pCloud) verweisen auf externe Plattformen mit eigenen Datenschutzbestimmungen.</p>'
                },
                {
                    title: '6. Lokaler Browserspeicher & Service Worker Cache',
                    body: '<p>Ihre Anzeigeeinstellungen (Hell-/Dunkelmodus, bevorzugte Sprache und Effektmodus) werden ausschließlich lokal im <code>localStorage</code> und <code>sessionStorage</code> Ihres Browsers gespeichert, ergänzt um einen Offline-Ressourcen-Cache des Service Workers.</p>'
                },
                {
                    title: '7. Ihre Betroffenenrechte (Art. 15-21 DSGVO)',
                    body: '<p>Gemäß Art. 15-21 DSGVO haben Sie das Recht auf Auskunft, Berichtigung, Löschung sowie Einschränkung der Verarbeitung Ihrer ggf. übermittelten personenbezogenen Daten per E-Mail an <a href="mailto:daniel.karasani@gmail.com">daniel.karasani@gmail.com</a> sowie das Recht auf Beschwerde bei der zuständigen italienischen Datenschutzbehörde (<em>Garante per la protezione dei dati personali</em>).</p>'
                },
                {
                    title: '8. Marken &amp; Logos',
                    body: '<p>Die auf dieser Website gezeigten Namen und Logos von Unternehmen, Hochschulen und Produkten sind Marken oder eingetragene Marken ihrer jeweiligen Inhaber. Sie dienen ausschließlich dazu, die in meinem Werdegang genannten Arbeitgeber, Ausbildungsstätten und Werkzeuge zu bezeichnen. Eine Partnerschaft oder Empfehlung durch die Inhaber ist damit nicht verbunden. Wenn Sie Inhaber einer Marke sind und eine Änderung oder Entfernung wünschen, schreiben Sie bitte an <a href="mailto:daniel.karasani@gmail.com">daniel.karasani@gmail.com</a>.</p>'
                }
            ],
            ctaHome: 'Zurück zur Startseite',
            ctaContact: 'Kontakt aufnehmen'
        },
        aboutPage: {
            h1: 'Die Architektur meiner Karriere',
            blocks: [
                {
                    title: 'Meine Ingenieurphilosophie',
                    body: 'Ich bewege mich an der Schnittstelle von Elektronik, Digitalisierung und Wirtschaft. Während ich die tiefen technischen Herausforderungen beim Leiterplatten-Routing, der SPS-Programmierung und Embedded-Entwicklung liebe, ist mein oberstes Ziel systemische Effizienz. Jedes Projekt, vom einzelnen Sensormodul bis zur unternehmensweiten EAM-Einführung, beginnt für mich mit derselben Frage: <em>Welchen messbaren Mehrwert schafft dies für das Unternehmen?</em>'
                },
                {
                    title: 'Vier Jahre Industriepraxis (2021-2025)',
                    body: 'Vier Jahre lang verband ich bei Dr. Schär (zunächst ein Jahr im technischen Projektpraktikum, 2021-2022, und anschließend drei Jahre als berufsbegleitender Student im dualen Studium, 2022-2025) das dreisprachige Ingenieurstudium an der unibz mit technischem Projektmanagement und Global Production Engineering. Diese Praxisnähe ermöglichte es mir, Automatisierungskonzepte direkt an internationalen Produktionslinien umzusetzen: von der werksübergreifenden Stammdatenkonsolidierung über technische Pflichtenhefte bis hin zu PowerBI-Dashboards und EAM-Rollouts.'
                },
                {
                    title: 'Recherche, Fakten & Politik',
                    body: 'Ich gehe Themen gern auf den Grund: Daten und Statistiken sammeln, Behauptungen bis zur Quelle zurückverfolgen und herausfinden, was tatsächlich stimmt. Ebenso wichtig ist mir, die Ergebnisse korrekt und vollständig weiterzugeben, damit sich andere eine eigene Meinung bilden können. Besonders intensiv befasse ich mich mit der italienischen Politik. Das verstehe ich unter Politikberatung: gründliche, quellenbasierte Recherche als Grundlage für bessere Entscheidungen.'
                },
                {
                    title: 'Aktueller Fokus & Nächste Schritte',
                    body: 'Derzeit widme ich mich in Vollzeit dem Abschluss meines Bachelor of Science (B.Sc., Klasse L-09) in Industrie- und Maschineningenieurwesen mit Schwerpunkt Automation an der Freien Universität Bozen (voraussichtlicher Abschluss: <strong>März 2027 / Frühjahr 2027</strong>). Meine Abschlussarbeit untersucht, wie Augmented Reality, KI und Condition Monitoring ungeplante Ausfallzeiten in der industriellen Instandhaltung senken können. Im Anschluss plane ich ein Masterstudium in <strong>Wirtschaftsingenieurwesen</strong> an der <strong>TU Wien</strong> mit Start im Jahr 2027 (spätestens Herbst 2027).'
                }
            ],
            ctaContact: 'Kontakt aufnehmen',
            ctaTimeline: 'Berufserfahrung ansehen'
        },
        airPage: {
            tagline: 'Matura-Projekt der TFO Meran · Okt. 2020 - Mai 2021',
            h1: 'Air Analyzer: Präzise Raumluftüberwachung',
            quote: '„Jetzt wird’s angezeigt!“',
            specs: [
                { label: 'Mikrocontroller', value: 'NXP MC9S08AW32' },
                { label: 'Firmware', value: 'Assembler' },
                { label: 'Schnittstellen', value: 'I2C · SPI · UART' },
                { label: 'Prototyp-BOM', value: '258,27 €' },
                { label: 'Aufwand', value: '192 Stunden' }
            ],
            intro: 'Die Idee zum Air Analyzer entstand während der COVID-19-Lockdowns, einer Zeit, die eindrücklich verdeutlichte, wie stark die Raumluftqualität Gesundheit und Konzentration beeinflusst. Zu oft bleiben gesundheitsschädliche Gewohnheiten bestehen, weil schlechte Luft unsichtbar bleibt. Ziel war eine eigenständige Messstation, die zentrale Luftparameter erfasst und verständlich anzeigt, damit das Unsichtbare greifbar und veränderbar wird.',
            s1Title: 'Systemarchitektur & Hardware-Design',
            s1Text: 'Für optimale Bauteilplatzierung, Luftzirkulation und Modularität wurde die Hardware auf zwei individuell in EAGLE geroutete Leiterplatten aufgeteilt und über ein Flachbandkabel verbunden:',
            s1List: [
                '<strong>Hauptplatine (Main Board):</strong> Beherbergt den NXP-Mikrocontroller, zwei lineare Spannungsregler (LM1117 5V und 3,3V) sowie das primäre Industriesensor-Array.',
                '<strong>HMI-Platine (HMI Board):</strong> Integriert das 2,8-Zoll SPI-TFT-Farbdisplay, Bedientaster, Potentiometer für die Hintergrundbeleuchtung, einen 90-dB-Piezo-Summer für Grenzwertalarme und Status-LEDs.'
            ],
            s2Title: 'Original-Hardwarefotos & EAGLE-Dokumentation',
            galleryHint: 'Direkt aus der Matura-Projektdokumentation 2021 extrahiert. Klicken Sie auf eine Abbildung für die Vollansicht.',
            gallery: [
                { src: 'images/air-analyzer-real-front.webp', w: 642, h: 560, cad: false, alt: 'Air-Analyzer-Prototyp im Betrieb mit aktivem 2,8-Zoll-TFT-Startbildschirm und Status-LEDs', cap: 'Prototyp · Aktives TFT & Status-LEDs' },
                { src: 'images/air-analyzer-real-angle.webp', w: 620, h: 640, cad: false, alt: 'Schrägansicht des fertigen Air-Analyzer-Gehäuses mit seitlichem Stromanschluss und Bedienelementen', cap: 'Gehäuseperspektive & Stromversorgung' },
                { src: 'images/air-analyzer-real-pcb-main.webp', w: 1280, h: 1296, cad: true, alt: 'Zweilagiges Hauptplatinen-Layout V2.0 in Autodesk EAGLE mit NXP MC9S08AW32 und Sensirion-Anschlüssen', cap: 'Hauptplatine V2.0 PCB (Autodesk EAGLE)' },
                { src: 'images/air-analyzer-real-pcb-hmi.webp', w: 1280, h: 1289, cad: true, alt: 'HMI-Platinen-Layout V2.0 in Autodesk EAGLE mit 2,8-Zoll-TFT-Anschluss, 7 Tastern, LEDs und Bestückungsdruck', cap: 'HMI-Platine V2.0 PCB & Bestückungsdruck' },
                { src: 'images/air-analyzer-real-schematic.webp', w: 1440, h: 995, cad: true, alt: 'Autodesk EAGLE Schaltplan (Blatt 3/3) mit SHT85, MPL3115A2, KY-037, SGP30, SPS30 und AD8615-Operationsverstärker', cap: 'Sensor-Array & AD8615 Schaltplan (3/3)' },
                { src: 'images/air-analyzer-real-block-diagram.webp', w: 1135, h: 893, cad: true, alt: 'Blockschaltbild der Stromversorgung und Signalarchitektur vom 9-V-Netzteil über LM1117 5V/3,3V bis zu µC und HMI', cap: 'Anlagenschema & Blockschaltbild' },
                { src: 'images/air-analyzer-real-program-flow.webp', w: 605, h: 1503, cad: true, alt: 'Programmaufbau als Ablaufdiagramm: Start, Kontrolllampen, Tasterroutine, Sensoren-Auslesung, TFT-Routine, Sonstiges', cap: 'Programmablauf (geplanter Aufbau)' },
                { src: 'images/air-analyzer-real-spi-code.webp', w: 1438, h: 924, cad: true, alt: 'Assembler-Ausschnitt mit SPI-Interrupt-Routine und Senderoutinen für TFT-Befehle und -Daten', cap: 'Assembler: SPI-Routinen für das TFT' },
                { src: 'images/air-analyzer-real-enclosure-sketch.webp', w: 1540, h: 1408, cad: true, alt: 'Handgezeichnete Gehäuseskizze mit Maßen in Zoll und Millimetern', cap: 'Handskizze des Gehäuses' }
            ],
            s3Title: 'Industrietaugliches Sensor-Array',
            s3List: [
                '<strong>Sensirion SPS30:</strong> MCERTS-zertifizierter optischer Feinstaubsensor mit Laserstreuung für hochpräzise PM2.5-Messungen.',
                '<strong>Sensirion SGP30:</strong> Multipixel-CMOSens&reg;-Gassensor zur Messung flüchtiger organischer Verbindungen (TVOC) und eCO<sub>2</sub>.',
                '<strong>Sensirion SHT85:</strong> Hochpräziser digitaler Temperatur- und Luftfeuchtigkeitssensor über I2C mit ±1,5 % rF und ±0,1 °C Genauigkeit.',
                '<strong>Freescale/NXP MPL3115A2:</strong> Piezoresistiver Absolutdrucksensor mit integrierter Höhenberechnung über I2C.',
                '<strong>Grove Luminanzsensor:</strong> Misst die Umgebungshelligkeit, gekoppelt mit einem berechneten Rail-to-Rail-Operationsverstärker (AD8615) zur sauberen Skalierung von 2,3 V auf 5 V Logikpegel.',
                '<strong>KY-037 Akustiksensor:</strong> Modul zur Überwachung der Umgebungsgeräusche mit analogem Signalausgang und schwellwertgesteuertem Digitalausgang.'
            ],
            s4Title: 'Embedded Software & Protokoll-Integration',
            s4Text: 'Die Firmware des Geräts für den Freescale/NXP MC9S08AW32 wurde in Assembler statt in einer Hochsprache geschrieben, um Timing und Hardware direkt zu steuern:',
            s4List: [
                '<strong>Modularer Aufbau:</strong> Eigene Module für Hardware-Initialisierung, Kontrollleuchten, Tasten, Summer und TFT-Grafik.',
                '<strong>Schnittstellen:</strong> Die Platinen stellen I2C, UART und SPI an einem einzigen 8-Bit-Mikrocontroller bereit; das Display wird über SPI angesteuert.',
                '<strong>Projektstand (Mai 2021):</strong> LEDs, Tasten, Summer und Display funktionierten in Assembler. Das Gesamtsystem mit allen Sensoren lief nur mit einem Arduino und dessen fertigen Bibliotheken. Das Auslesen der Sensoren in Assembler wurde bis zum Ende des Schuljahres nicht fertig: Wegen der Corona-Beschränkungen gab es weniger Laborstunden, sodass die Leiterplatten nur eingeschränkt getestet werden konnten und einige Fehler offenblieben.',
                '<strong>Oszilloskop-Debugging:</strong> Durch Analyse des SPI-Taktsignals wurde ein kritischer TFT-Startfehler identifiziert: Eine zu hohe Baudrate schnitt das 5-V-Signal bei 3 V ab und wurde über den internen Takt-Vorteiler behoben.'
            ],
            s5Title: 'Wirtschaftlichkeit & Projektmanagement',
            s5Text: 'Durchgeführt nach strukturierten Projektmanagement-Methoden mit Gantt-Zeitplänen, Meilensteinen und definierten Arbeitspaketen (WPs):',
            s5List: [
                '<strong>Stückliste (BOM):</strong> Die reinen Bauteilkosten für einen Prototyp beliefen sich auf ca. <strong>258,27 €</strong>.',
                '<strong>Dokumentierter Aufwand:</strong> Entwicklung, Aufbau, Firmware und Dokumentation umfassten exakt <strong>192 Arbeitsstunden</strong>.',
                '<strong>Skalierungsprognose:</strong> Die gesamten F&amp;E-Kosten für Einheit #1 lagen bei <strong>3.854,77 €</strong>; Serien-Simulationen ab 1.000 Stück zeigten eine drastische Stückkostensenkung.'
            ],
            docLabel: 'Vollständige Dokumentation (62 Seiten) · auf Anfrage erhältlich',
            docRequest: 'Dokumentation anfragen'
        },
        blogPage: {
            tagline: 'Technische Einblicke & Forschung',
            h1: 'Das Logik-Logbuch',
            quote: 'Die Schnittstelle von industriellen Systemen, Hardware und Strategie dokumentieren.',
            filterAria: 'Beiträge nach Kategorie filtern',
            filters: [
                { val: 'all', label: 'Alle Beiträge' },
                { val: 'Engineering & Research', label: 'Engineering & Forschung' },
                { val: 'General Topics', label: 'Allgemeine Themen' }
            ],
            searchAria: 'Blogbeiträge durchsuchen',
            searchPh: 'Artikel suchen...',
            sortLabel: 'Sortieren nach:',
            sorts: [
                { val: 'default', label: 'Standard' },
                { val: 'newest', label: 'Neueste zuerst' },
                { val: 'oldest', label: 'Älteste zuerst' },
                { val: 'az', label: 'Alphabetisch (A-Z)' },
                { val: 'za', label: 'Alphabetisch (Z-A)' }
            ],
            listHeading: 'Alle Artikel',
            readCta: 'Artikel lesen',
            backCta: 'Alle Artikel'
        }
    },

    // ========================================================================
    // ITALIAN (FORMAL LEI CONSISTENT THROUGHOUT)
    // ========================================================================
    it: {
        lang: 'it',
        suffix: '-it',
        ogLocale: 'it_IT',
        ogAlternates: ['en_GB', 'de_DE'],
        skipLink: 'Vai al contenuto principale',
        preloaderText: 'INIZIALIZZAZIONE DEL SISTEMA...',
        navAria: 'Navigazione principale',
        searchAria: 'Cerca nel sito (Ctrl+K)',
        fxAria: 'Attiva/disattiva effetti visivi (Completo / Minimale)',
        themeAria: 'Attiva/disattiva tema chiaro e scuro',
        menuAria: 'Attiva/disattiva menu di navigazione',
        backToTopAria: 'Inizio pagina',
        highlightsAria: 'Punti chiave',
        langAria: {
            en: 'Passa alla lingua inglese',
            de: 'Passa alla lingua tedesca',
            it: 'Passa alla lingua italiana'
        },
        nav: {
            about: 'Chi Sono',
            projects: 'Progetti',
            experience: 'Esperienza',
            education: 'Formazione',
            skills: 'Competenze',
            blog: 'Blog',
            contact: 'Contatto'
        },
        pages: {
            index: {
                file: 'index-it.html',
                canonical: `${SITE_URL}/index-it.html`,
                title: 'Daniel Karasani | Portfolio di Ingegneria Industriale e Meccanica',
                description: 'Portfolio di Daniel Karasani, Studente di Ingegneria Industriale e Meccanica (Automazione) presso la unibz, specializzato in Ottimizzazione dei Processi, Trasformazione Digitale, sistemi EAM e Analisi dei Dati.'
            },
            about: {
                file: 'about-it.html',
                canonical: `${SITE_URL}/about-it.html`,
                title: 'Chi Sono | Daniel Karasani: Filosofia Ingegneristica e Percorso Duale',
                description: 'Scopra la filosofia ingegneristica di Daniel Karasani, il suo percorso quadriennale in Dr. Schär con unibz (1 anno di tirocinio + 3 anni di studio duale) e la ricerca attuale su Realtà Aumentata e IA nella manutenzione.'
            },
            air: {
                file: 'air-analyzer-it.html',
                canonical: `${SITE_URL}/air-analyzer-it.html`,
                title: 'Caso di Studio Air Analyzer | Daniel Karasani',
                description: 'Prototipo di stazione per il monitoraggio della qualità dell’aria interna con PCB personalizzati in EAGLE, sensori industriali Sensirion e firmware in Assembler.'
            },
            blog: {
                file: 'blog-it.html',
                canonical: `${SITE_URL}/blog-it.html`,
                title: 'Il Diario della Logica | Blog di Ingegneria di Daniel Karasani',
                description: 'Approfondimenti ingegneristici, ricerca sulla manutenzione industriale e strumenti digitali documentati da Daniel Karasani.'
            },
            privacy: {
                file: 'privacy-it.html',
                canonical: `${SITE_URL}/privacy-it.html`,
                title: 'Informativa Privacy e Note Legali | Daniel Karasani',
                description: 'Informativa sulla privacy ai sensi del GDPR (UE 2016/679) relativa a hosting GitHub Pages, statistiche senza cookie GoatCounter, modulo di contatto Web3Forms e archiviazione locale.'
            }
        },
        hero: {
            tagline: 'Studente di Ingegneria Industriale e Meccanica (Automazione) @ unibz',
            h1Line1: 'Ingegnerizzare sistemi.',
            h1Line2: 'Ottimizzare la realtà.',
            rotatorSr: 'Ambiti chiave: Automatizzare i sistemi industriali, Ottimizzare i processi produttivi, Guidare la trasformazione digitale, Trasformare i dati in decisioni, Unire tecnologia e business.',
            rotatorInitial: 'Automatizzare i sistemi industriali.',
            pillars: ['Ottimizzazione dei Processi', 'Trasformazione Digitale', 'Analisi dei Dati', 'Ponte tra Tecnologia e Business'],
            quote: '«Il progresso inizia nella mente e si rivela nelle prestazioni.»',
            intro: 'Opero all’incrocio tra elettronica, digitalizzazione ed economia. Amo la sfida tecnica di circuiti, automazione e codice, senza mai perdere di vista la realtà aziendale.',
            ctaExp: 'Esperienza',
            ctaContact: 'Contatti',
            cvLabel: 'CV (PDF)',
            cvAvail: 'disponibile su richiesta',
            cvRequest: 'Richieda il CV',
            siteUpdated: 'Sito aggiornato: Dic 2026'
        },
        highlights: [
            { value: '4 anni', label: 'Dr. Schär (1 anno Tirocinio + 3 anni Studio Duale)' },
            { value: 'B.Sc. L-09', label: 'Ingegneria Industriale e Meccanica (Automazione)' },
            { value: 'DE · IT · EN', label: 'Tedesco Madrelingua · Italiano C1 · Inglese C1' },
            { value: '9 Certificati', label: 'Lingue, IA, Informatica e Sicurezza Industriale' }
        ],
        about: {
            heading: 'Chi Sono',
            p1: 'Sono sempre stato affascinato dal funzionamento delle cose, ma sono ancora più motivato a renderle più efficienti. Da aspirante ingegnere, osservo il mondo con curiosità analitica e concretizzo le idee attraverso un approccio pragmatico.',
            p2: 'Per me, innovare non significa ignorare il passato, ma costruire su di esso. Mi impegno a comprendere la storia di ogni sistema per concentrare le energie su soluzioni che risolvano problemi concreti e generino valore reale.',
            statement: '«Credo che la migliore ingegneria non porti avanti solo la tecnologia, ma faccia progredire l’intera azienda.»',
            focusHeading: 'Interessi Professionali',
            focusPillars: [
                { icon: 'cog', title: 'Ingegneria Industriale' },
                { icon: 'trend', title: 'Analisi Economica e Sviluppo Strategie' },
                { icon: 'sliders', title: 'Ottimizzazione Processi e Trasformazione Digitale' },
                { icon: 'book', title: 'Gestione della Conoscenza' },
                { icon: 'landmark', title: 'Consulenza Politica' },
                { icon: 'fileSearch', title: 'Ricerca Fattuale, Dati e Analisi Tematica' }
            ],
            cta: 'Storia Completa'
        },
        projects: {
            heading: 'Progetti in Evidenza',
            lead: 'Dall’elettronica Assembler e robotica PLC IEC 61131-3 alla progettazione di fabbrica in 3D, intralogistica AGV e ricerca tesi su Realtà Aumentata.',
            spotlight: {
                kicker: 'Progetto in Corso',
                title: 'Octapse: Note e Attività Local-First',
                status: 'In sviluppo attivo · Download pubblico non ancora disponibile',
                desc: 'Un’app per note e attività per Linux e Android che salva tutto in semplici file Markdown, in una cartella a scelta. Nessun account, funziona offline.',
                role: '<strong>Il mio ruolo:</strong> l’idea e la direzione sono mie. Decido che cosa deve fare l’app e quali regole segue; il codice è scritto con un assistente di programmazione IA.',
                chips: ['Tauri 2', 'Rust', 'Svelte 5', 'SQLite FTS5'],
                caseHref: 'octapse-it.html',
                caseLabel: 'Leggi il Caso di Studio',
                siteHref: 'https://octapse-site.octapse.workers.dev/it',
                siteLabel: 'Sito di Octapse'
            },
            items: [
                {
                    slides: AIR_SLIDES,
                    tagline: 'Hardware & Embedded · Ott 2020 - Mag 2021',
                    title: 'Air Analyzer: Qualità dell’Aria',
                    desc: 'Prototipo di stazione di monitoraggio ambientale sviluppato da zero con doppia scheda PCB in EAGLE, sensori industriali MCERTS PM2.5/TVOC e firmware in Assembler per NXP MC9S08AW32.',
                    chip: 'Assembler · EAGLE · I2C/SPI',
                    linkHref: 'air-analyzer-it.html',
                    linkLabel: 'Caso di Studio',
                    external: false
                },
                {
                    slides: AR_SLIDES,
                    tagline: 'Ricerca di Tesi · In corso',
                    title: 'AR nella Manutenzione Industriale',
                    desc: 'Analisi della trasformazione digitale nel settore alimentare: definizione di un framework per integrare Realtà Aumentata, IA e Condition Monitoring al fine di ridurre i fermi macchina non pianificati.',
                    chip: 'AR · IA · Smart Maintenance',
                    linkHref: 'ar-maintenance-it.html',
                    linkLabel: 'Approfondimento',
                    external: false
                },
                {
                    slides: VGR_SLIDES,
                    tagline: 'Automazione PLC · Lug 2024 · Modulo Individuale',
                    title: 'Robot a Ventosa 3 Assi (PLC)',
                    desc: 'Logica di controllo modulare IEC 61131-3 (FBD) per stazione VGR Fischertechnik a 24V: calibrazione Homing, anello chiuso su 3 encoder/PWM con anti-collisione sull’asse Z e valvola 3/2.',
                    chip: 'IEC 61131-3 · FBD · Encoder/PWM',
                    linkHref: 'vgr-plc-automation-it.html',
                    linkLabel: 'Caso di Studio',
                    external: false
                },
                {
                    slides: IKEA_SLIDES,
                    tagline: 'Progettazione Impianti · Giu 2024',
                    title: 'IKEA-ALVE: Stabilimento & visTABLE',
                    desc: 'Selezione europea del sito su 30 anni, bilanciamento di linea a 5 stazioni (LCR vs. LNFT), loop pull Kanban/CONWIP, esclusione quantitativa del Cobot e layout 3D visTABLE con CRAFT & ALDEP.',
                    chip: 'visTABLE · CRAFT/ALDEP · Lean',
                    linkHref: 'ikea-vistable-factory-it.html',
                    linkLabel: 'Caso di Studio',
                    external: false
                },
                {
                    bgImg: 'images/duka-intralogistics-architecture.svg',
                    tagline: 'Industry Challenge duka AG · Gen 2024',
                    title: 'Automazione Intralogistica AGV',
                    desc: 'Concetto ibrido con 2 AGV a contrappeso senza razze e rulliere per spedizioni da 25 pallet/h, validato su AutoCAD (ciclo medio 81,1 s vs takt 2,4 min) con ROI triennale di ~36%.',
                    chip: 'AGV · AutoCAD · Intralogistica',
                    linkHref: 'duka-intralogistics-it.html',
                    linkLabel: 'Caso di Studio',
                    external: false
                },
                {
                    slides: PPS_SLIDES,
                    tagline: 'Pianificazione Produzione · Mag 2023',
                    title: 'Konditorei MAX: Tool PPS Excel/VBA',
                    desc: 'Applicativo gestionale da 19 fogli e 65 grafici con previsioni su 6 stagioni, scorte di sicurezza al 95% (z = 1,645), costi di setup standardizzati e lotti EOQ ottimizzati su 12 referenze.',
                    chip: 'Excel · VBA · EOQ & Forecast',
                    linkHref: 'pps-konditorei-max-it.html',
                    linkLabel: 'Caso di Studio',
                    external: false
                }
            ]
        },
        experience: {
            heading: 'Esperienza Professionale',
            trademarkNote: 'Nomi e loghi appartengono ai rispettivi titolari e servono solo a identificare i miei datori di lavoro e istituti di formazione.',
            trademarkLink: 'Nota sui marchi',
            lead: 'Quattro anni di esperienza industriale presso Dr. Schär (1 anno di tirocinio + 3 anni di percorso duale), affiancati dalla gestione amministrativa digitale nell’impresa di famiglia e tirocini tecnici sul campo.',
            schaer: {
                totalDates: 'Lug 2021 - Lug 2025 · 4 anni (1 anno Tirocinio + 3 anni Studio Duale)',
                roles: [
                    {
                        title: 'Global Production Engineer',
                        badges: ['Studio Duale', 'In sede'],
                        meta: 'Giu 2023 - Lug 2025 (2 anni 2 mesi) · Postal, Alto Adige, Italia',
                        bullets: [
                            'Collaborazione determinante all’implementazione multi-impianto del software di manutenzione (EAM) mediante consolidamento autonomo dei dati anagrafici.',
                            'Trasferimento dei dati dal precedente sistema Microsoft Dynamics NAV a IFS Ultimo: esportazione, preparazione e importazione con grandi file Excel e SQL.',
                            'Sviluppo di processi e funzioni aggiuntivi in Ultimo, con risoluzione degli errori e adattamento dei workflow insieme al supporto Ultimo.',
                            'Raccolta e consolidamento dei dati su CO₂ e consumi (elettricità, acqua, energia, rifiuti) di tutti i siti produttivi, in sostituzione di una figura del reparto.'
                        ],
                        moreLabel: 'Mostra altre 5 responsabilità (9 totali)',
                        moreBullets: [
                            'Sviluppo di documentazione utente e video tutorial per aumentare l’adozione e l’efficienza applicativa del software.',
                            'Creazione dei layout di linee produttive e macchine per la loro visualizzazione nel sistema di manutenzione.',
                            'Etichettatura delle macchine dello stabilimento di Laives con codici QR di Ultimo, leggibili direttamente con l’app per smartphone.',
                            'Conteggio manuale delle scorte nel magazzino di Postal e poi di Laives, con correzione delle giacenze sul posto e nel sistema.',
                            'Supporto integrale al reparto di ingegneria di produzione nelle attività operative e organizzative di progetto.'
                        ],
                        skills: ['Software EAM (IFS Ultimo)', 'Migrazione Dati', 'SQL', 'Microsoft Dynamics NAV', 'Dati Anagrafici', 'Dati CO₂ e Consumi', 'Gestione Scorte', 'Documentazione Tecnica']
                    },
                    {
                        title: 'Global Technical Project Manager',
                        badges: ['Studio Duale', 'In sede'],
                        meta: 'Gen 2023 - Giu 2023 (6 mesi) · Postal, Alto Adige, Italia',
                        bullets: [
                            'Responsabile del coordinamento di progetti tecnici nel settore dell’industria alimentare internazionale.'
                        ],
                        skills: ['Project Management Tecnico', 'MS Office 365', 'Microsoft PowerPoint']
                    },
                    {
                        title: 'Corporate Technical Project Manager',
                        badges: ['Studio Duale', 'In sede'],
                        meta: 'Lug 2022 - Dic 2022 (6 mesi) · Postal, Alto Adige, Italia',
                        bullets: [
                            'Collaborazione a progetti di investimento ad alta priorità trasversali a tutti gli stabilimenti ed elaborazione di specifiche tecniche per sistemi industriali.',
                            'Supervisione tecnica e organizzativa dell’introduzione multi-impianto del software di manutenzione e assistenza.',
                            'Introduzione di processi decisionali basati sui dati in produzione e gestione delle dashboard interne PowerBI.',
                            'Individuazione di ottimizzazioni prestazionali e proposta di investimenti per automazione e razionalizzazione.'
                        ],
                        moreLabel: 'Mostra altre 6 responsabilità (10 totali)',
                        moreBullets: [
                            'Elaborazione di linee guida tecnologiche trasversali e standardizzazione delle tecnologie tra gli stabilimenti.',
                            'Ottimizzazione e stabilizzazione dei processi produttivi per conto dei rispettivi responsabili di stabilimento.',
                            'Gestione di progetti tecnologici tramite gli strumenti aziendali interni di project management.',
                            'Aggiornamento puntuale dei superiori sullo stato e sull’avanzamento dei progetti.',
                            'Supporto negli acquisti tecnici e nell’allineamento delle specifiche con i fornitori.',
                            'Supporto nella verifica e nel rilascio delle fatture tecniche.'
                        ],
                        skills: ['PowerBI', 'Software EAM', 'Capacità Analitiche', 'Specifiche Tecniche', 'Microsoft Dynamics NAV']
                    },
                    {
                        title: 'Corporate Technical Project Intern',
                        badges: ['Tirocinio', 'Ibrido'],
                        meta: 'Lug 2021 - Giu 2022 (1 anno) · Postal, Alto Adige, Italia',
                        bullets: [
                            'Partecipazione all’implementazione e al consolidamento dei dati di un software di manutenzione multi-sito con focus sulla gestione dei ricambi.',
                            'Ottimizzazione di documenti standard aziendali tramite l’integrazione di controlli modulo strutturati.',
                            'Supporto all’ufficio tecnico specialistico nelle attività progettuali operative.'
                        ],
                        skills: ['Software EAM', 'Gestione Ricambi', 'Microsoft Office', 'Visual Basic / VBA']
                    }
                ],
                reference: {
                    badge: 'Referenza Aziendale Ufficiale · Arbeitszeugnis',
                    period: 'Impiego Studio Duale: Lug 2022 - Lug 2025',
                    quote: '«Ha lavorato costantemente in modo molto autonomo, strutturato e accurato, ottenendo costantemente risultati eccellenti. Con il suo impegno proattivo ha contribuito in misura determinante allo sviluppo dei nostri processi tecnici. Ha svolto tutti i compiti assegnati sempre con nostra piena e massima soddisfazione; il suo comportamento verso superiori e colleghi è sempre stato esemplare.»',
                    originalNote: 'Estratto tradotto dall’Arbeitszeugnis ufficiale in lingua tedesca (valutazione massima: «stets zu unserer vollsten Zufriedenheit» · «jederzeit vorbildlich»).',
                    source: 'Dr. Schär AG · Postal (BZ), Giugno 2025',
                    availability: 'Certificato completo e contatto di referenza disponibili su richiesta.'
                }
            },
            idal: {
                datePrefix: 'Feb 2022 - Presente',
                durationFallback: '4 anni 10 mesi',
                company: 'IDAL BAU di Karasani Fatos',
                role: 'Assistente Amministrativo d’Ufficio',
                badges: ['Part-time', 'Impresa Familiare'],
                meta: 'Merano, Alto Adige, Italia',
                intro: 'Supporto amministrativo e digitale nell’impresa edile familiare individuale, per garantire continuità operativa e precisione documentale.',
                bullets: [
                    'Supporto alle operazioni amministrative quotidiane di un’impresa edile autonoma, assicurando flussi di lavoro ordinati e puntuali.',
                    'Redazione e invio di preventivi, calcoli dei prezzi e fatture tramite MS Office 365, migliorando l’accuratezza documentale.',
                    'Gestione della comunicazione e-mail con clienti, fornitori e partner in modo chiaro e professionale.',
                    'Mantenimento di un archivio digitale e cartaceo strutturato per contratti, registri e documentazione di cantiere.',
                    'Supporto ai processi d’ufficio informatici e digitali per migliorare l’efficienza operativa della ditta individuale.',
                    'Coordinamento degli appuntamenti e assistenza di base alla clientela.'
                ],
                skills: ['Microsoft Office 365', 'Amministrazione Digitale', 'Preventivi e Calcoli', 'Gestione Clienti']
            },
            traineeships: {
                dates: 'Lug 2019 - Ago 2020',
                heading: 'Tirocini Tecnici',
                zoeschg: {
                    title: 'Tirocinio Elettrotecnico | Zoeschg GmbH (Electric Innovation)',
                    badges: ['Tirocinio', 'In sede'],
                    meta: 'Lug 2020 - Ago 2020 (2 mesi) · Merano, Alto Adige, Italia',
                    bullets: [
                        'Manutenzione di impianti elettrici in ambito residenziale e commerciale.',
                        'Installazione di sistemi di illuminazione intelligenti.',
                        'Installazione di stazioni di ricarica elettriche (e-mobility) e supporto al collaudo degli impianti sotto supervisione tecnica.',
                        'Esperienza pratica con strumentazione, procedure di sicurezza e flussi operativi di cantiere.'
                    ],
                    skills: ['Impianti Elettrici', 'Manutenzione Elettrica', 'Illuminazione Intelligente', 'Stazioni di Ricarica Elettriche'],
                    reference: {
                        badge: 'Conferma Ufficiale di Tirocinio · Referenza Verificata',
                        period: 'Tirocinio: 01/07/2020 - 31/08/2020',
                        quote: '«Il Sig. Karasani si è dimostrato molto cortese, collaborativo, puntuale e molto coscienzioso; gli auguriamo tutto il meglio per il suo futuro percorso professionale.»',
                        originalNote: 'Estratto tradotto dalla conferma ufficiale di tirocinio in lingua tedesca («sehr zuvorkommend, kollegial, pünktlich und sehr gewissenhaft»).',
                        source: 'Zoeschg GmbH - Srl · Merano (BZ), Aprile 2021',
                        availability: 'Attestato ufficiale di tirocinio completo disponibile su richiesta.'
                    }
                },
                frigotherm: {
                    title: 'Tirocinio Tecnico Frigorista | Frigotherm Ferrari GmbH/Srl',
                    badges: ['Tirocinio', 'Tempo pieno', 'In sede'],
                    meta: 'Lug 2019 - Ago 2019 (2 mesi) · Lana, Alto Adige, Italia',
                    bullets: [
                        'Impiego a tempo pieno principalmente nel montaggio e nell’installazione di impianti frigoriferi.',
                        'Esecuzione di attività di manutenzione ordinaria, assistenza tecnica e diagnosi guasti.',
                        'Affiancamento ai tecnici nelle verifiche diagnostiche e sostituzione di componenti.',
                        'Apprendimento pratico dei principi di termodinamica, circuiti frigoriferi e sistemi HVAC.'
                    ],
                    skills: ['Montaggio Impianti Frigoriferi', 'Meccanica', 'Installazione Elettrica', 'HVAC e Termodinamica'],
                    reference: {
                        badge: 'Attestato di Servizio Ufficiale · Referenza Verificata',
                        period: 'Impiego a Tempo Pieno: 01/07/2019 - 31/08/2019',
                        quote: '«Ha svolto il proprio lavoro sempre con la massima soddisfazione dei superiori ed è stato per noi un ottimo supporto durante i mesi estivi.»',
                        originalNote: 'Estratto tradotto dall’attestato di servizio ufficiale in lingua tedesca («immer zur vollsten Zufriedenheit der Vorgesetzten» · ambito principale: montaggio di impianti frigoriferi).',
                        source: 'Frigotherm Ferrari Srl / GmbH · Lana (BZ), Maggio 2020',
                        availability: 'Attestato di servizio completo disponibile su richiesta.'
                    }
                }
            }
        },
        education: {
            heading: 'Formazione e Credenziali',
            unibz: {
                name: 'Libera Università di Bolzano (unibz)',
                faculty: 'Facoltà di Ingegneria',
                facultyUrl: 'https://www.unibz.it/it/faculties/engineering/',
                dates: 'Sett 2021 - Previsto Mar 2027 · Percorso Duale (Dr. Schär)',
                degree: '<strong>Laurea Triennale (B.Sc., Classe L-09)</strong> in Ingegneria Industriale e Meccanica.',
                detail: 'Percorso di studio duale trilingue (<em>formazione universitaria cooperativa e integrata nel lavoro</em>) con indirizzo <strong>Automazione Industriale</strong> e focus su Industria 4.0, affiancato da 4 anni di esperienza industriale presso <strong>Dr. Schär</strong> (1 anno di tirocinio 2021-2022 + 3 anni di impiego duale 2022-2025). Laurea prevista: <strong>marzo 2027 (primavera 2027)</strong>, seguita dal previsto Master in <strong>Wirtschaftsingenieurwesen (Ingegneria Industriale e Gestionale)</strong> presso la <strong>TU Wien</strong>.',
                courseworkTitle: 'Piano di Studi e Metodologie',
                coursework: ['Componenti di Automazione', 'Ingegneria di Processo', 'Qualità e FMEA', 'Programmazione e Controllo Produzione', 'Lean Manufacturing', 'Gestione Impianti e Produzione', 'Logistica Produttiva', 'Progettazione Meccanica e Materiali', 'Gestione Aziendale e Marketing'],
                linkFaculty: 'Facoltà di Ingegneria',
                linkVideo: 'Video di Presentazione'
            },
            tfo: {
                name: 'Istituto Tecnologico “Oskar von Miller” Merano',
                faculty: 'TFO Merano · Scuola Superiore Tecnologica',
                dates: '2016 - 2021',
                degree: '<strong>Diploma di Maturità Tecnica</strong>',
                detail: 'Indirizzo Elettronica ed Elettrotecnica con articolazione <strong>Elettronica, Robotica e Informatica Industriale</strong>.',
                courseworkTitle: 'Materie Tecniche Principali',
                coursework: ['Elettronica', 'Automazione', 'Progettazione Sistemi Elettrici/Elettronici', 'PCB Design (EAGLE)', 'Informatica', 'Disegno Tecnico', 'Tecnologie Applicate', 'Fisica, Diritto ed Economia'],
                linkProject: 'Caso di Studio Air Analyzer'
            },
            certsHeading: 'Licenze e Certificazioni',
            verifyLabel: 'Certificato',
            idPrefix: 'ID Credenziale:',
            issuedPrefix: 'Rilasciato',
            certs: [
                { icon: 'globe', title: 'Certificazione Inglese C1', issuer: 'Libera Università di Bolzano (unibz)', date: 'Ago 2025', id: 'QvtSslDJQVm-1PUg1i5puQ', url: 'https://bestr.it/award/show/QvtSslDJQVm-1PUg1i5puQ' },
                { icon: 'globe', title: 'IELTS Academic: Band 6.5', issuer: 'IELTS Official', date: 'Mag 2025', id: '', url: '' },
                { icon: 'globe', title: 'Attestato di Bilinguismo C1 (Tedesco / Italiano)', issuer: 'Provincia Autonoma di Bolzano - Alto Adige', date: 'Sett 2023', id: '', url: '', onRequest: true },
                { icon: 'spark', title: 'Career Essentials in Generative AI', issuer: 'Microsoft & LinkedIn', date: 'Giu 2023', id: '', url: 'https://www.linkedin.com/learning/certificates/6bd8c3ec6b130cd04a8d83e5f5e0f8884868be1f4a182c84f0200d91ff7121a0/' },
                { icon: 'globe', title: 'Certificazione Italiano C1', issuer: 'Libera Università di Bolzano (unibz)', date: 'Mar 2023', id: 'yWsoFiZRSviszT-v4Dv1kA', url: 'https://bestr.it/award/show/yWsoFiZRSviszT-v4Dv1kA' },
                { icon: 'car', title: 'Patente di Guida (Categoria B)', issuer: 'Ministero delle Infrastrutture e dei Trasporti', date: 'Ott 2020', id: '', url: '' },
                { icon: 'shield', title: 'Formazione Specifica Sicurezza (ATECO C, F, H, J)', issuer: 'Provincia Autonoma di Bolzano - Alto Adige', date: 'Gen 2019', id: '', url: '' },
                { icon: 'monitor', title: 'ECDL: Patente Europea del Computer', issuer: 'AICA', date: 'Dic 2018', id: '2304856', url: '' },
                { icon: 'shield', title: 'Sicurezza sul Lavoro: Formazione Generale (4 ore)', issuer: 'Provincia Autonoma di Bolzano - Alto Adige', date: 'Dic 2017', id: '', url: '' }
            ]
        },
        skills: {
            heading: 'Conoscenze e Competenze Tecniche',
            moreLabel: 'Mostra altre {n}',
            categories: [
                {
                    title: 'Ingegneria e Operations',
                    tags: ['Ingegneria Industriale', 'Digitalizzazione', 'Project Management Tecnico', 'Ottimizzazione Processi', 'Produzione Snella', 'Smart Manufacturing', 'FMEA', 'Documentazione Tecnica', 'Gestione della Conoscenza', 'Sviluppo Strategico']
                },
                {
                    title: 'Sistemi Enterprise e BI',
                    tags: ['PowerBI', 'IFS Ultimo (EAM)', 'Microsoft Dynamics (NAV / 365)', 'Analisi dei Dati', 'Excel & VBA', 'Database e Migrazione Dati', 'Gestione Scorte e Magazzino', 'Microsoft Office 365', 'Privacy dei Dati']
                },
                {
                    title: 'Software, CAD e Hardware',
                    tags: ['AutoCAD', 'ANSYS (Base)', 'MSC Adams', 'visTABLE', 'Autodesk EAGLE (PCB)', 'Elettronica', 'Elettrotecnica', 'Ingegneria Meccanica', 'Installazioni Elettriche']
                },
                {
                    title: 'Automazione, Simulazione e Codice',
                    tags: ['MATLAB / Simulink', 'C# / Visual Basic', 'SQL', 'Arduino (C/C++)', 'Assembler', 'Siemens Step 7 (PLC)', 'Siemens LOGO!', 'LTSpice', 'Maple', 'Markdown', 'Strumenti Open-Source', 'Git', 'Visual Studio']
                },
                {
                    title: 'Analisi e Competenze Trasversali',
                    tags: ['Problem Solving Analitico', 'Lavoro di Squadra Interfunzionale', 'Project Management', 'Decision Making', 'Capacità di Adattamento', 'Comunicazione', 'Organizzazione', 'Gestione del Tempo']
                },
                {
                    title: 'Lingue',
                    isLang: true,
                    tags: ['Tedesco (Madrelingua)', 'Italiano (C1 · Attestato di Bilinguismo Provincia di Bolzano)', 'Inglese (C1 · Certificazione linguistica unibz)']
                }
            ],
            verifiedTitle: 'Valutazioni delle Competenze LinkedIn superate:',
            verifiedItems: ['C#', 'AutoCAD', 'Git', 'Microsoft PowerPoint']
        },
        expertise: {
            heading: 'Ambiti di Specializzazione',
            moreLabel: 'Mostra altri {n} ambiti',
            tags: ['Ingegneria Industriale', 'Automazione Industriale', 'Trasformazione Digitale', 'Innovazione', 'Industria 4.0 e 5.0', 'Intelligenza Artificiale', 'Ottimizzazione dei Processi', 'Analisi dei Dati', 'Processi Produttivi', 'Lean Management', 'Miglioramento Continuo', 'Smart Maintenance', 'Realtà Aumentata e Virtuale', 'Robotica', 'Sostenibilità', 'Economia Circolare', 'Nuovi Sistemi Didattici', 'Gestione Conoscenza Personale', 'Produttività', 'Consulenza Politica', 'Ricerca Fattuale e Dati', 'Ricerca Tematica', 'Mentalità Ingegneristica']
        },
        cta: {
            heading: 'Costruiamo qualcosa di concreto insieme.',
            text: 'Che abbia in mente un progetto ingegneristico specifico, un’iniziativa di trasformazione digitale o desideri confrontarsi sul futuro dell’automazione industriale, sono sempre aperto a nuove connessioni. Basato in Alto Adige, operativo a livello internazionale.'
        },
        contact: {
            heading: 'Iniziamo una Conversazione',
            nameLabel: 'Il Suo Nome',
            namePh: 'Nome e Cognome',
            emailLabel: 'Indirizzo E-Mail',
            emailPh: 'nome@azienda.it',
            msgLabel: 'Il Suo Messaggio',
            msgPh: 'Come posso esserLe utile?',
            submit: 'Invia Messaggio'
        },
        footer: {
            availability: 'Disponibile per progetti e collaborazioni a Merano, in Alto Adige e oltre.',
            location: 'Merano (BZ), Alto Adige, Italia · daniel.karasani@gmail.com · Numero di telefono su richiesta',
            tagline: 'Progettato e ingegnerizzato per massime prestazioni.',
            copyright: 'Sviluppato da Daniel Karasani &copy; 2026. Tutti i diritti riservati.',
            privacyBtn: 'Informativa Privacy e Note Legali',
            emailLabel: 'Email',
            betaLabel: 'Laboratorio Beta'
        },
        privacyPage: {
            tagline: 'Trasparenza e Protezione dei Dati · GDPR (UE) 2016/679',
            h1: 'Informativa sulla Privacy e Note Legali',
            quote: 'Informativa sul trattamento dei dati ai sensi del Regolamento (UE) 2016/679 (GDPR) e della normativa italiana applicabile.',
            intro: 'Questo portfolio personale presenta attività ingegneristiche, accademiche e progetti tecnici senza alcun tracciamento pubblicitario o profilazione commerciale.',
            sections: [
                {
                    title: '1. Titolare del Trattamento',
                    body: '<p>Daniel Karasani, Merano (BZ), Alto Adige, Italia. Contatto email: <a href="mailto:daniel.karasani@gmail.com">daniel.karasani@gmail.com</a>.</p>'
                },
                {
                    title: '2. Hosting Statico e Log del Server (GitHub Pages)',
                    body: '<p>Questo sito statico è ospitato su <strong>GitHub Pages</strong> (GitHub, Inc., 88 Colin P Kelly Jr St, San Francisco, CA 94107, USA). Durante la navigazione, il fornitore di hosting può registrare dati tecnici di connessione nei log di accesso (indirizzo IP, data e ora, risorsa richiesta, user agent) al solo fine di garantire sicurezza, disponibilità e integrità operativa del servizio (art. 6, par. 1, lett. f GDPR).</p>'
                },
                {
                    title: '3. Statistiche di Visita senza Cookie (GoatCounter)',
                    body: '<p>Per misurare il traffico aggregato nel pieno rispetto della riservatezza, il sito utilizza <strong>GoatCounter</strong>, uno strumento di analisi privo di cookie di profilazione, senza tracciamento cross-site e senza memorizzazione di identificatori personali sul Suo dispositivo.</p>'
                },
                {
                    title: '4. Modulo di Contatto (Web3Forms)',
                    body: '<p>I dati inseriti volontariamente nel modulo di contatto presente in home page (nome, indirizzo email e messaggio) vengono inoltrati tramite connessione cifrata HTTPS attraverso il servizio <strong>Web3Forms</strong> unicamente per rispondere alla Sua richiesta (art. 6, par. 1, lett. b e f GDPR) e non vengono ceduti né venduti a terzi per scopi di marketing.</p>'
                },
                {
                    title: '5. Caratteri Web e Link Esterni',
                    body: '<p>I caratteri tipografici (<code>Inter</code> e <code>Outfit</code>) sono ospitati direttamente su questo sito; non viene stabilita alcuna connessione a Google Fonts. Articoli e casi di studio sono pre-renderizzati come pagine statiche, quindi nessuna libreria di script viene caricata da CDN di terze parti. I collegamenti verso piattaforme esterne (come LinkedIn, GitHub e certificati su pCloud) rimandano a servizi di terze parti soggetti alle rispettive informative privacy.</p>'
                },
                {
                    title: '6. Archiviazione Locale e Cache del Browser',
                    body: '<p>Le preferenze di interfaccia (tema chiaro/scuro, lingua selezionata e modalità effetti visivi) vengono salvate esclusivamente in locale nel <code>localStorage</code> e <code>sessionStorage</code> del Suo browser, insieme alla cache tecnica offline del Service Worker per velocizzare il caricamento delle pagine.</p>'
                },
                {
                    title: '7. Diritti dell’Interessato (Art. 15-21 GDPR)',
                    body: '<p>Ai sensi degli articoli 15-21 del GDPR, Lei ha il diritto di richiedere in qualsiasi momento l’accesso, la rettifica, la cancellazione o la limitazione del trattamento dei dati personali eventualmente inviati scrivendo a <a href="mailto:daniel.karasani@gmail.com">daniel.karasani@gmail.com</a>, nonché il diritto di proporre reclamo al <em>Garante per la protezione dei dati personali</em>.</p>'
                },
                {
                    title: '8. Marchi e Loghi',
                    body: '<p>I nomi e i loghi di aziende, università e prodotti mostrati su questo sito sono marchi o marchi registrati dei rispettivi titolari. Sono utilizzati esclusivamente per identificare i datori di lavoro, gli istituti di formazione e gli strumenti citati nel mio percorso. Il loro uso non implica alcuna collaborazione o approvazione da parte dei titolari. Se è titolare di un marchio e ne desidera la modifica o la rimozione, può scrivere a <a href="mailto:daniel.karasani@gmail.com">daniel.karasani@gmail.com</a>.</p>'
                }
            ],
            ctaHome: 'Torna alla Home',
            ctaContact: 'Contatti'
        },
        aboutPage: {
            h1: 'L’Architettura della mia Carriera',
            blocks: [
                {
                    title: 'La mia Filosofia Ingegneristica',
                    body: 'Opero all’incrocio tra elettronica, digitalizzazione ed economia. Sebbene ami le sfide tecniche più profonde legate alla progettazione di PCB, alla programmazione PLC e al codice embedded, il mio obiettivo ultimo è l’efficienza sistemica. Affronto ogni progetto, dal singolo modulo sensore al rollout aziendale di un software EAM, con la stessa domanda: <em>In che modo genera un valore misurabile per l’azienda?</em>'
                },
                {
                    title: 'Quattro Anni in Industria (2021-2025)',
                    body: 'Per quattro anni presso Dr. Schär, iniziando con un tirocinio annuale in progetti tecnici (2021-2022) seguito da tre anni come studente lavoratore nel percorso duale (2022-2025), ho affiancato il percorso universitario trilingue alla unibz alla gestione di progetti tecnici e al Global Production Engineering. Questa esperienza mi ha permesso di applicare i modelli teorici di automazione direttamente sulle linee produttive internazionali: consolidando dati anagrafici multi-impianto, redigendo specifiche tecniche, gestendo dashboard PowerBI e supportando l’implementazione del software di manutenzione.'
                },
                {
                    title: 'Ricerca, Fatti e Politica',
                    body: 'Mi piace approfondire i temi: raccogliere dati e statistiche, risalire alla fonte delle affermazioni e capire che cosa è realmente vero. Per me è altrettanto importante divulgare i risultati in modo corretto e completo, affinché ciascuno possa formarsi la propria opinione. Seguo con particolare attenzione la politica italiana. È questo che intendo per consulenza politica: una ricerca approfondita e basata sulle fonti, come fondamento per decisioni migliori.'
                },
                {
                    title: 'Focus Attuale e Prossimo Capitolo',
                    body: 'Attualmente mi dedico a tempo pieno al completamento della Laurea Triennale (B.Sc., Classe L-09) in Ingegneria Industriale e Meccanica con specializzazione in Automazione presso la Libera Università di Bolzano, con laurea prevista a <strong>marzo 2027 (primavera 2027)</strong>. La mia tesi esplora l’integrazione tra Realtà Aumentata, Intelligenza Artificiale e Condition Monitoring per ridurre i fermi macchina nella manutenzione industriale. Guardando avanti, prevedo di proseguire nel 2027 (al più tardi nell’autunno 2027) con un Master in <strong>Wirtschaftsingenieurwesen (Ingegneria Industriale e Gestionale)</strong> presso la <strong>TU Wien (Vienna)</strong>.'
                }
            ],
            ctaContact: 'Contatti',
            ctaTimeline: 'Esperienza Completa'
        },
        airPage: {
            tagline: 'Progetto di Maturità TFO Merano · Ott 2020 - Mag 2021',
            h1: 'Air Analyzer: Monitoraggio di Precisione della Qualità dell’Aria Interna',
            quote: '«Jetzt wird’s angezeigt!» (Ora viene visualizzato!)',
            specs: [
                { label: 'Microcontrollore', value: 'NXP MC9S08AW32' },
                { label: 'Firmware', value: 'Assembler' },
                { label: 'Protocolli', value: 'I2C · SPI · UART' },
                { label: 'BOM Prototipo', value: '€258,27' },
                { label: 'Impegno R&S', value: '192 Ore' }
            ],
            intro: 'La genesi dell’Air Analyzer è nata durante i lockdown legati al COVID-19, un periodo che ha evidenziato quanto la qualità dell’aria negli ambienti chiusi incida su salute e concentrazione. Troppo spesso persistono abitudini dannose per la salute semplicemente perché l’aria viziata resta invisibile. L’obiettivo era una stazione autonoma che misurasse i parametri chiave e li mostrasse in modo chiaro, affinché l’invisibile diventasse tangibile e gestibile.',
            s1Title: 'Architettura di Sistema e Design Hardware',
            s1Text: 'Per ottimizzare posizionamento dei componenti, flusso d’aria e modularità, l’architettura hardware è stata divisa in due PCB progettati su misura in EAGLE e collegati tramite cavo a nastro:',
            s1List: [
                '<strong>Scheda Principale (Main Board):</strong> ospita il microcontrollore NXP, i regolatori di tensione lineari (LM1117 5V e 3,3V) e l’array principale di sensori industriali.',
                '<strong>Scheda HMI (HMI Board):</strong> integra il display TFT SPI a colori da 2,8 pollici, i pulsanti tattili, il potenziometro per la retroilluminazione, un cicalino piezoelettrico da 90 dB per gli allarmi di soglia e i LED di stato.'
            ],
            s2Title: 'Foto Hardware Originali e Documentazione EAGLE',
            galleryHint: 'Estratte direttamente dalla documentazione di maturità 2021. Clicchi su qualsiasi figura per ingrandirla a schermo intero.',
            gallery: [
                { src: 'images/air-analyzer-real-front.webp', w: 642, h: 560, cad: false, alt: 'Prototipo di Air Analyzer in funzione con display TFT da 2,8 pollici attivo e LED di stato', cap: 'Prototipo · TFT e LED di Stato' },
                { src: 'images/air-analyzer-real-angle.webp', w: 620, h: 640, cad: false, alt: 'Vista prospettica del contenitore Air Analyzer con ingresso alimentazione DC e comandi', cap: 'Prospettiva Contenitore e Alimentazione' },
                { src: 'images/air-analyzer-real-pcb-main.webp', w: 1280, h: 1296, cad: true, alt: 'Layout PCB a doppio strato della Main Board V2.0 in Autodesk EAGLE con NXP MC9S08AW32 e sensori Sensirion', cap: 'PCB Main Board V2.0 (Autodesk EAGLE)' },
                { src: 'images/air-analyzer-real-pcb-hmi.webp', w: 1280, h: 1289, cad: true, alt: 'Layout PCB della HMI Board V2.0 in Autodesk EAGLE con interfaccia TFT 2,8 pollici, 7 pulsanti, LED e serigrafia', cap: 'PCB HMI Board V2.0 e Serigrafia' },
                { src: 'images/air-analyzer-real-schematic.webp', w: 1440, h: 995, cad: true, alt: 'Schema elettrico Autodesk EAGLE (Foglio 3/3) con SHT85, MPL3115A2, KY-037, SGP30, SPS30 e amplificatore AD8615', cap: 'Schema Sensori e Op-Amp AD8615 (3/3)' },
                { src: 'images/air-analyzer-real-block-diagram.webp', w: 1135, h: 893, cad: true, alt: 'Schema a blocchi di alimentazione e segnali dall’alimentatore 9V ai regolatori LM1117 5V/3,3V fino a µC e HMI', cap: 'Schema a Blocchi di Sistema' },
                { src: 'images/air-analyzer-real-program-flow.webp', w: 605, h: 1503, cad: true, alt: 'Struttura del programma come diagramma di flusso: avvio, spie LED, routine dei pulsanti, lettura dei sensori, routine TFT, altro', cap: 'Flusso del Programma (struttura prevista)' },
                { src: 'images/air-analyzer-real-spi-code.webp', w: 1438, h: 924, cad: true, alt: 'Estratto Assembler con la routine di interrupt SPI e le routine di invio di comandi e dati al TFT', cap: 'Assembler: Routine SPI per il TFT' },
                { src: 'images/air-analyzer-real-enclosure-sketch.webp', w: 1540, h: 1408, cad: true, alt: 'Schizzo a mano dell’involucro con misure in pollici e millimetri', cap: 'Schizzo a Mano dell’Involucro' }
            ],
            s3Title: 'Array di Sensori di Livello Industriale',
            s3List: [
                '<strong>Sensirion SPS30:</strong> sensore ottico certificato MCERTS a scattering laser per misurazioni altamente precise di polveri sottili PM2.5.',
                '<strong>Sensirion SGP30:</strong> sensore di gas multi-pixel CMOSens&reg; per il monitoraggio di composti organici volatili (TVOC) ed eCO<sub>2</sub>.',
                '<strong>Sensirion SHT85:</strong> sensore digitale ad alta precisione per temperatura e umidità relativa su bus I2C (±1,5% RH e ±0,1 °C).',
                '<strong>Freescale/NXP MPL3115A2:</strong> sensore piezoresistivo di pressione barometrica assoluta con calcolo altitudine integrato su bus I2C.',
                '<strong>Grove Luminance Sensor:</strong> misura l’intensità luminosa ambientale, accoppiato a un amplificatore operazionale Rail-to-Rail (AD8615) calcolato su misura per adattare l’uscita da 2,3V al livello logico 5V.',
                '<strong>Modulo Sensore Acustico KY-037:</strong> sensore per il monitoraggio del rumore ambientale con uscita analogica e rilevamento digitale a soglia.'
            ],
            s4Title: 'Software Embedded e Integrazione dei Protocolli',
            s4Text: 'Il firmware del dispositivo per il Freescale/NXP MC9S08AW32 è stato scritto in Assembler, senza un linguaggio di alto livello, per controllare direttamente temporizzazione e hardware:',
            s4List: [
                '<strong>Architettura Modulare:</strong> moduli separati per inizializzazione hardware, LED di stato, pulsanti, buzzer e grafica TFT.',
                '<strong>Interfacce:</strong> le schede offrono I2C, UART e SPI su un unico microcontrollore a 8 bit; il display è pilotato tramite SPI.',
                '<strong>Stato del Progetto (maggio 2021):</strong> LED, pulsanti, buzzer e display funzionavano in Assembler. Il sistema completo, sensori inclusi, funzionava solo con un Arduino e le sue librerie già pronte. La lettura dei sensori in Assembler non è stata completata entro la fine dell’anno scolastico: le restrizioni COVID-19 avevano ridotto le ore di laboratorio, limitando i test dei PCB e lasciando irrisolti alcuni problemi.',
                '<strong>Debug con Oscilloscopio:</strong> risolto un problema critico di avvio del display TFT analizzando il segnale di clock SPI: il baud rate eccessivo tagliava il segnale da 5V a 3V, corretto regolando il prescaler interno del clock.'
            ],
            s5Title: 'Fattibilità Commerciale e Gestione del Progetto',
            s5Text: 'Eseguito secondo rigorose metodologie di project management tramite diagrammi di Gantt, milestone e Pacchetti di Lavoro (WP) definiti:',
            s5List: [
                '<strong>Distinta Base (BOM):</strong> il costo netto dei componenti per un singolo prototipo ammonta a circa <strong>€258,27</strong>.',
                '<strong>Ore di Sviluppo Documentate:</strong> progettazione, assemblaggio, firmware e documentazione hanno richiesto esattamente <strong>192 ore</strong>.',
                '<strong>Proiezioni di Scala:</strong> il costo totale di R&amp;S per l’unità #1 è stato stimato in <strong>€3.854,77</strong>, con simulazioni di scala che mostrano una netta riduzione del costo unitario su lotti da 1.000 unità.'
            ],
            docLabel: 'Documentazione completa (62 pagine, in tedesco) · disponibile su richiesta',
            docRequest: 'Richieda la documentazione'
        },
        blogPage: {
            tagline: 'Approfondimenti di Ingegneria e Ricerca',
            h1: 'Il Diario della Logica',
            quote: 'Documentare l’intersezione tra sistemi industriali, hardware e strategia.',
            filterAria: 'Filtra articoli per categoria',
            filters: [
                { val: 'all', label: 'Tutti gli Articoli' },
                { val: 'Engineering & Research', label: 'Ingegneria e Ricerca' },
                { val: 'General Topics', label: 'Argomenti Generali' }
            ],
            searchAria: 'Cerca articoli del blog',
            searchPh: 'Cerca articoli...',
            sortLabel: 'Ordina per:',
            sorts: [
                { val: 'default', label: 'Predefinito' },
                { val: 'newest', label: 'Più recenti' },
                { val: 'oldest', label: 'Meno recenti' },
                { val: 'az', label: 'Alfabetico (A-Z)' },
                { val: 'za', label: 'Alfabetico (Z-A)' }
            ],
            listHeading: 'Tutti gli Articoli',
            readCta: 'Leggi l’Articolo',
            backCta: 'Tutti gli Articoli'
        }
    }
};

// ============================================================================
// SHARED HTML HEAD, NAVBAR, FOOTER & PRIVACY MODAL RENDERERS
// ============================================================================
const CRITICAL_CSS = `
:root{--bg-main:#fcfaf8;--bg-hero:#efe9e0;--text-dark:#261f1b;--text-muted:#584d46;--accent:#c89b72;--accent-text:#84542b;--nav-bg:rgba(252,250,248,0.88)}
html.dark-theme{color-scheme:dark}
html.dark-theme,body.dark-theme,html.dark-theme body{--bg-main:#161210;--bg-hero:#1d1815;--text-dark:#f8f4ef;--text-muted:#c2b6ac;--accent:#d8b08d;--accent-text:#e3be9c;--nav-bg:rgba(22,18,16,0.9)}
body{background-color:var(--bg-main);color:var(--text-dark)}
#preloader{position:fixed;inset:0;width:100%;height:100vh;height:100dvh;background:#231d19;z-index:10010;display:flex;flex-direction:column;justify-content:center;align-items:center;transition:opacity .3s ease,visibility .3s ease}
html.dark-theme #preloader,body.dark-theme #preloader{background:#161210}
.loader-text{color:#f8f4ef;font-family:'Courier New',Courier,monospace;font-size:clamp(.9rem,2.5vw,1.1rem);letter-spacing:2px;margin-bottom:18px;text-align:center;padding:0 20px}
.loader-bar{width:min(240px,72vw);height:2px;background:rgba(248,244,239,.2);position:relative;overflow:hidden}
.loader-fill{position:absolute;inset:0 auto 0 0;width:0;background:var(--accent);animation:loadBar .55s cubic-bezier(.22,1,.36,1) forwards}
@keyframes loadBar{0%{width:0}100%{width:100%}}
html.preloader-skipped #preloader{display:none!important}
.loaded #preloader{opacity:0;visibility:hidden;pointer-events:none}
`.trim();

function renderHead(d, pageKey, extraHead = '') {
    const p = d.pages[pageKey];
    const enHref = DATA.en.pages[pageKey].canonical;
    const deHref = DATA.de.pages[pageKey].canonical;
    const itHref = DATA.it.pages[pageKey].canonical;
    const ogImage = p.ogImage || (pageKey === 'air'
        ? `${SITE_URL}/images/air-analyzer-real-front.webp`
        : `${SITE_URL}/images/og-card-daniel-karasani.png`);
    const ogImageMeta = p.ogImage
        ? `\n    <meta property="og:image:type" content="image/jpeg">\n    <meta property="og:image:width" content="1200">\n    <meta property="og:image:height" content="630">\n    <meta property="og:image:alt" content="${p.ogImageAlt}">`
        : (pageKey === 'air'
            ? ''
            : `\n    <meta property="og:image:type" content="image/png">\n    <meta property="og:image:width" content="1200">\n    <meta property="og:image:height" content="630">\n    <meta property="og:image:alt" content="Daniel Karasani, Industrial &amp; Mechanical Engineering Portfolio">`);
    const ogType = p.ogType || (pageKey === 'air' ? 'article' : 'website');

    const prefetches = ['en', 'de', 'it']
        .filter(l => l !== d.lang)
        .map(l => `    <link rel="prefetch" href="${DATA[l].pages[pageKey].file}">`)
        .join('\n');

    const langRedirect = (pageKey === 'index' && d.lang === 'en')
        ? `            try{var sl=localStorage.getItem('lang');var q=new URLSearchParams(location.search);var ref=document.referrer||'';var fromSameOrigin=ref.indexOf(location.origin+'/')===0;if(!q.has('lang')&&!fromSameOrigin&&(sl==='de'||sl==='it')){location.replace('index-'+sl+'.html'+location.hash);return;}}catch(e){}\n`
        : '';

    return `<!DOCTYPE html>
<html lang="${d.lang}">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${p.title}</title>
    <meta name="description" content="${p.description}">
    <meta name="author" content="Daniel Karasani">
    <link rel="canonical" href="${p.canonical}">
    <link rel="alternate" hreflang="en" href="${enHref}">
    <link rel="alternate" hreflang="de" href="${deHref}">
    <link rel="alternate" hreflang="it" href="${itHref}">
    <link rel="alternate" hreflang="x-default" href="${enHref}">

    <!-- Open Graph & Twitter Card -->
    <meta property="og:title" content="${p.title}">
    <meta property="og:description" content="${p.description}">
    <meta property="og:image" content="${ogImage}">${ogImageMeta}
    <meta property="og:url" content="${p.canonical}">
    <meta property="og:type" content="${ogType}">
    <meta property="og:locale" content="${d.ogLocale}">
    <meta property="og:locale:alternate" content="${d.ogAlternates[0]}">
    <meta property="og:locale:alternate" content="${d.ogAlternates[1]}">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="${p.title}">
    <meta name="twitter:description" content="${p.description}">
    <meta name="twitter:image" content="${ogImage}">

    <!-- Icons & PWA -->
    <link rel="icon" type="image/svg+xml" href="DanielKarasani-favcon.svg">
    <link rel="icon" type="image/png" sizes="32x32" href="favicon_io/favicon-32x32.png">
    <link rel="apple-touch-icon" sizes="180x180" href="favicon_io/apple-touch-icon.png">
    <link rel="manifest" href="manifest.json">
    <meta name="theme-color" content="#c89b72">

    <!-- Self-hosted fonts -->
    <link rel="preload" href="fonts/inter-latin.woff2" as="font" type="font/woff2" crossorigin>
    <link rel="preload" href="fonts/outfit-latin.woff2" as="font" type="font/woff2" crossorigin>
${prefetches}
${extraHead}
    <!-- Privacy-First Cookieless Analytics (GoatCounter) -->
    <script data-goatcounter="https://danielkarasani01.goatcounter.com/count" async src="https://gc.zgo.at/count.js"></script>

    <style id="critical-path-css">${CRITICAL_CSS}</style>
    <link rel="stylesheet" href="styles.css?v=24">
    <script src="script.js?v=24" defer></script>

    <script>
        (function(){
${langRedirect}            var t=null,skip=false,fx=null;
            try{t=localStorage.getItem('theme');skip=sessionStorage.getItem('preloader-completed')==='true';fx=localStorage.getItem('fx-mode');}catch(e){}
            var dark=window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches;
            var rm=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            if(t==='dark'||(!t&&dark))document.documentElement.classList.add('dark-theme');
            if(fx==='minimal'||(!fx&&rm)){document.documentElement.classList.add('minimal-mode','preloader-skipped');}
            else{if(fx==='full'){document.documentElement.classList.add('fx-force-full');}if(skip){document.documentElement.classList.add('preloader-skipped');}}
            function hide(){var p=document.getElementById('preloader');if(p&&(!document.body||!document.body.classList.contains('loaded'))){if(document.body)document.body.classList.add('loaded');try{sessionStorage.setItem('preloader-completed','true');}catch(e){}}}
            setTimeout(hide,1500);
        })();
    </script>
    <noscript>
        <style>
            #preloader,.cursor-outline,#search-toggle,#fx-toggle,#theme-toggle,.hamburger-menu,#back-to-top{display:none!important}
            .reveal{opacity:1!important;transform:none!important}
            .project-slideshow .project-slide:first-child{opacity:1!important}
            @media(max-width:1140px){nav{position:static!important;height:auto!important;padding:12px 0!important}.nav-container{flex-wrap:wrap!important;justify-content:center!important;gap:10px!important}.nav-links{position:static!important;display:flex!important;flex-direction:row!important;flex-wrap:wrap!important;height:auto!important;transform:none!important;opacity:1!important;pointer-events:auto!important;padding:8px 0!important;background:transparent!important;gap:6px!important}.nav-links li{width:auto!important;opacity:1!important;transform:none!important}.nav-links a{font-size:.9rem!important;padding:6px 10px!important;min-height:36px!important}.hero{padding-top:36px!important}}
        </style>
    </noscript>
</head>`;
}

function renderNav(d, pageKey) {
    const idx = d.pages.index.file;
    const prefix = pageKey === 'index' ? '' : idx;
    const links = [
        { href: d.pages.about.file, label: d.nav.about, active: pageKey === 'about' },
        { href: `${prefix}#projects`, label: d.nav.projects, active: pageKey === 'air' },
        { href: `${prefix}#experience`, label: d.nav.experience, active: false },
        { href: `${prefix}#education`, label: d.nav.education, active: false },
        { href: `${prefix}#skills`, label: d.nav.skills, active: false },
        { href: d.pages.blog.file, label: d.nav.blog, active: pageKey === 'blog' || pageKey.startsWith('post-') },
        { href: `${prefix}#contact`, label: d.nav.contact, active: false }
    ];

    const navItems = links.map(l => {
        const cur = l.active ? ' aria-current="page" class="nav-active"' : '';
        return `                <li><a href="${l.href}"${cur}>${l.label}</a></li>`;
    }).join('\n');

    const langLinks = ['en', 'de', 'it'].map((code, i) => {
        const target = (code === 'en' && pageKey === 'index') ? 'index.html?lang=en' : DATA[code].pages[pageKey].file;
        const isCur = code === d.lang;
        const cls = isCur ? ' class="active" aria-current="true"' : '';
        const sep = i < 2 ? '\n                <span class="divider" aria-hidden="true">|</span>' : '';
        return `                <a href="${target}" data-lang="${code}"${cls} aria-label="${d.langAria[code]}">${code.toUpperCase()}</a>${sep}`;
    }).join('\n');

    return `<body>
    <script>(function(){try{var t=localStorage.getItem('theme');var d=window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches;if(t==='dark'||(!t&&d))document.body.classList.add('dark-theme');}catch(e){}})();</script>

    <a href="#main-content" class="skip-link">${d.skipLink}</a>

    <div id="preloader" aria-hidden="true">
        <div class="loader-text">${d.preloaderText}</div>
        <div class="loader-bar"><div class="loader-fill"></div></div>
    </div>

    <div class="cursor-outline" aria-hidden="true"></div>

    <nav aria-label="${d.navAria}">
        <div class="nav-container">
            <a href="${idx}" class="logo">Daniel<span class="logo-last-name">&nbsp;Karasani</span><span class="logo-dot">.</span></a>
            <ul class="nav-links">
${navItems}
            </ul>
            <div class="nav-utilities">
                <div class="lang-switcher">
${langLinks}
                </div>
                <button type="button" id="search-toggle" class="nav-icon-btn" aria-label="${d.searchAria}">${ICONS.search}</button>
                <button type="button" id="fx-toggle" class="nav-icon-btn" aria-label="${d.fxAria}" title="${d.fxAria}" aria-pressed="true">${ICONS.sparkles}</button>
                <button type="button" id="theme-toggle" class="nav-icon-btn" aria-label="${d.themeAria}" aria-pressed="false">${ICONS.moon}</button>
                <button type="button" class="hamburger-menu" aria-label="${d.menuAria}" aria-expanded="false">
                    <span></span><span></span><span></span>
                </button>
            </div>
        </div>
        <div class="scroll-progress-bar" role="presentation" aria-hidden="true"><div class="scroll-progress-fill"></div></div>
    </nav>`;
}

function renderFooter(d, extraBeforeBodyClose = '') {
    return `    <footer>
        <div class="social-links">
            <a href="https://www.linkedin.com/in/daniel-karasani" target="_blank" rel="noopener noreferrer">${ICONS.linkedin} LinkedIn</a>
            <a href="https://github.com/danielkarasani" target="_blank" rel="noopener noreferrer">${ICONS.github} GitHub</a>
            <a href="mailto:daniel.karasani@gmail.com">${ICONS.mail} ${d.footer.emailLabel}</a>
        </div>
        <div class="footer-details">
            <p class="footer-availability"><span class="availability-dot" aria-hidden="true"></span>${d.footer.availability}</p>
            <p>${d.footer.location}</p>
            <p>${d.footer.tagline}</p>
            <p>${d.footer.copyright}</p>
            <div class="footer-legal-row">
                <a href="${d.pages.privacy.file}" class="footer-legal-link">${d.footer.privacyBtn}</a>
                <span class="footer-legal-sep" aria-hidden="true">·</span>
                <a href="beta.html" class="footer-legal-link">${ICONS.flask} ${d.footer.betaLabel}</a>
            </div>
        </div>
    </footer>

    <button type="button" id="back-to-top" aria-label="${d.backToTopAria}">${ICONS.arrowUp}</button>
${extraBeforeBodyClose}
</body>
</html>`;
}

// ============================================================================
// BLOG POSTS: BUILD-TIME MARKDOWN → STATIC, CRAWLABLE ARTICLE PAGES
// ============================================================================
// Every entry in blog-posts.json becomes one static page per language
// (<slug>.html, <slug>-de.html, <slug>-it.html) with its own title, description,
// canonical URL and link preview. The Markdown subset below is the one the posts
// use; anything else stops the build instead of rendering wrongly.
const POSTS = JSON.parse(fs.readFileSync(path.join(ROOT, 'blog-posts.json'), 'utf8'));

const escHtml = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const escAttr = s => escHtml(s).replace(/"/g, '&quot;');

function renderInline(text) {
    const codes = [];
    let out = text.replace(/`([^`]+)`/g, (_, c) => {
        codes.push(`<code>${escHtml(c)}</code>`);
        return `\u0000${codes.length - 1}\u0000`;
    });
    out = escHtml(out);
    out = out.replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g, (_, alt, src) =>
        `<img src="${src.replace(/"/g, '&quot;')}" alt="${alt.replace(/"/g, '&quot;')}" loading="lazy" decoding="async">`);
    out = out.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, label, href) => {
        const ext = /^https?:\/\//.test(href) ? ' target="_blank" rel="noopener noreferrer"' : '';
        return `<a href="${href.replace(/"/g, '&quot;')}"${ext}>${label}</a>`;
    });
    out = out.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\*(.+?)\*/g, '<em>$1</em>');
    return out.replace(/\u0000(\d+)\u0000/g, (_, i) => codes[Number(i)]);
}

function renderMarkdown(md, file) {
    const lines = md.replace(/\r\n/g, '\n').split('\n');
    const html = [];
    const fail = (n, why) => { throw new Error(`${file}:${n + 1}: unsupported Markdown (${why})`); };
    const cells = row => row.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map(c => c.trim());
    let i = 0;
    while (i < lines.length) {
        const line = lines[i];
        if (!line.trim()) { i++; continue; }
        if (/^\s/.test(line)) fail(i, 'indented line');
        if (/^```/.test(line)) fail(i, 'code fence');
        if (/^</.test(line)) fail(i, 'raw HTML');

        const h = line.match(/^(#{1,6}) (.+)$/);
        if (h) {
            if (h[1].length === 1) fail(i, 'second level-one heading');
            html.push(`<h${h[1].length}>${renderInline(h[2].trim())}</h${h[1].length}>`);
            i++; continue;
        }
        if (/^- /.test(line)) {
            const items = [];
            while (i < lines.length && /^- /.test(lines[i])) items.push(`    <li>${renderInline(lines[i].slice(2).trim())}</li>`), i++;
            html.push(`<ul>\n${items.join('\n')}\n</ul>`);
            continue;
        }
        if (/^\d+\. /.test(line)) {
            const items = [];
            while (i < lines.length && /^\d+\. /.test(lines[i])) items.push(`    <li>${renderInline(lines[i].replace(/^\d+\. /, '').trim())}</li>`), i++;
            html.push(`<ol>\n${items.join('\n')}\n</ol>`);
            continue;
        }
        if (/^> ?/.test(line)) {
            const quote = [];
            while (i < lines.length && /^> ?/.test(lines[i])) quote.push(lines[i].replace(/^> ?/, '')), i++;
            html.push(`<blockquote><p>${renderInline(quote.join(' ').trim())}</p></blockquote>`);
            continue;
        }
        if (/^\|/.test(line)) {
            if (!lines[i + 1] || !/^\|[\s:|-]+\|\s*$/.test(lines[i + 1])) fail(i, 'table without separator row');
            const head = cells(line);
            i += 2;
            const rows = [];
            while (i < lines.length && /^\|/.test(lines[i])) rows.push(cells(lines[i])), i++;
            html.push(`<table tabindex="0">\n    <thead><tr>${head.map(c => `<th>${renderInline(c)}</th>`).join('')}</tr></thead>\n    <tbody>\n${rows.map(r => `        <tr>${r.map(c => `<td>${renderInline(c)}</td>`).join('')}</tr>`).join('\n')}\n    </tbody>\n</table>`);
            continue;
        }
        const para = [];
        while (i < lines.length && lines[i].trim() && !/^(#{1,6} |- |\d+\. |> ?|\||```|<|\s)/.test(lines[i])) para.push(lines[i].trim()), i++;
        html.push(`<p>${renderInline(para.join(' '))}</p>`);
    }
    return html.join('\n');
}

// Splits a post into its title (the single "# " heading), drops the italic
// "Published on …" line (the page hero shows the date) and renders the rest.
function loadPost(post, lang) {
    const file = post.files[lang];
    const raw = fs.readFileSync(path.join(ROOT, 'posts', file), 'utf8').replace(/\r\n/g, '\n');
    const m = raw.match(/^# (.+)\n+(?:\*[^*\n]+\*\n+)?/);
    if (!m) throw new Error(`posts/${file}: must start with a "# Title" line`);
    const body = raw.slice(m[0].length);
    const firstImage = (body.match(/!\[[^\]]*\]\(([^)\s]+)\)/) || [])[1] || '';
    return { title: renderInline(m[1].trim()), html: renderMarkdown(body, `posts/${file}`), firstImage };
}

const postKey = post => `post-${post.slug}`;
const postFile = (post, d) => `${post.slug}${d.suffix}.html`;

function registerPostPages() {
    for (const post of POSTS) {
        const ogFile = `images/og/${post.slug}.jpg`;
        const hasOg = fs.existsSync(path.join(ROOT, ogFile));
        for (const lang of ['en', 'de', 'it']) {
            const d = DATA[lang];
            d.pages[postKey(post)] = {
                file: postFile(post, d),
                canonical: `${SITE_URL}/${postFile(post, d)}`,
                title: `${escAttr(post.title[lang])} | Daniel Karasani`,
                description: escAttr(post.description[lang]),
                ogType: 'article',
                ogImage: hasOg ? `${SITE_URL}/${ogFile}` : '',
                ogImageAlt: escAttr(post.title[lang])
            };
        }
    }
}

function categoryLabel(d, category) {
    const f = d.blogPage.filters.find(x => x.val === category);
    return f ? f.label : category;
}

function buildPostPage(d, post) {
    const key = postKey(post);
    const page = d.pages[key];
    const { title, html } = loadPost(post, d.lang);
    const schemas = [{
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        headline: post.title[d.lang],
        description: post.description[d.lang],
        datePublished: post.isoDate,
        author: { '@type': 'Person', name: 'Daniel Karasani', url: `${SITE_URL}/` },
        image: page.ogImage || `${SITE_URL}/images/og-card-daniel-karasani.png`,
        mainEntityOfPage: page.canonical,
        inLanguage: d.lang
    }];
    if (post.slug === 'octapse') {
        schemas.push({
            '@context': 'https://schema.org',
            '@type': 'SoftwareApplication',
            name: 'Octapse',
            applicationCategory: 'ProductivityApplication',
            operatingSystem: 'Linux, Android',
            url: d.projects.spotlight.siteHref,
            description: d.projects.spotlight.desc,
            author: { '@type': 'Person', name: 'Daniel Karasani', url: `${SITE_URL}/` }
        });
    }
    const extraHead = schemas.map(sc => `    <script type="application/ld+json">${JSON.stringify(sc).replace(/</g, '\\u003c')}</script>`).join('\n');
    const metaLine = [categoryLabel(d, post.category), post.date[d.lang], post.readTime[d.lang]].map(escHtml).join(' · ');
    const siteBtn = post.slug === 'octapse'
        ? `\n            <a href="${d.projects.spotlight.siteHref}" target="_blank" rel="noopener noreferrer" class="btn btn-outline">${ICONS.ext} ${d.projects.spotlight.siteLabel}</a>`
        : '';

    return `${renderHead(d, key, extraHead)}
${renderNav(d, key)}

    <main id="main-content">
    <section class="hero case-study-hero">
        <div class="container reveal active">
            <span class="tagline">${metaLine}</span>
            <h1>${title}</h1>
            <p class="quote">${escHtml(post.description[d.lang])}</p>
        </div>
    </section>

    <article class="case-study-body reveal active">
        <div class="post-body">
${html}
        </div>

        <div class="case-study-actions">
            <a href="${d.pages.blog.file}" class="btn">${d.blogPage.backCta}</a>${siteBtn}
            <a href="${d.pages.index.file}#contact" class="btn btn-outline">${d.hero.ctaContact}</a>
        </div>
    </article>
    </main>

${renderFooter(d)}`;
}

// ============================================================================
// PAGE GENERATORS
// ============================================================================
function renderProjectVisual(pr, extraId = '') {
    if (Array.isArray(pr.slides) && pr.slides.length > 0) {
        const slidesHtml = pr.slides.map((s, idx) => {
            const cls = `project-slide${idx === 0 ? ' active' : ''}${s.contain ? ' project-slide-contain' : ''}`;
            return `                    <div class="${cls}" style="background-image: url('${s.src}');"></div>`;
        }).join('\n');
        const idAttr = extraId ? ` id="${extraId}"` : '';
        return `                <div${idAttr} class="project-image project-slideshow" data-interval="3600" role="region" aria-roledescription="carousel" aria-label="${pr.title}">\n${slidesHtml}\n                </div>`;
    }
    return `                <div class="project-image" style="background-image: url('${pr.bgImg}');" role="img" aria-label="${pr.title}"></div>`;
}

function buildIndexPage(d) {
    const personSchema = {
        '@context': 'https://schema.org',
        '@type': 'Person',
        name: 'Daniel Karasani',
        jobTitle: d.hero.tagline,
        description: d.pages.index.description,
        url: d.pages.index.canonical,
        image: `${SITE_URL}/images/daniel-karasani-industrial-engineer.webp`,
        email: 'mailto:daniel.karasani@gmail.com',
        affiliation: { '@type': 'CollegeOrUniversity', name: d.education.unibz.name },
        alumniOf: [
            { '@type': 'EducationalOrganization', name: d.education.tfo.name }
        ],
        knowsLanguage: ['de', 'it', 'en'],
        knowsAbout: ['Industrial Engineering', 'Automation', 'Process Optimisation', 'Digital Transformation', 'Data Analysis', 'EAM Software', 'PowerBI', 'FMEA', 'Lean Manufacturing', 'Personal Knowledge Management', 'Political Consulting', 'Thematic & Data Research'],
        address: {
            '@type': 'PostalAddress',
            addressLocality: d.lang === 'de' ? 'Meran' : 'Merano',
            addressRegion: d.lang === 'de' ? 'Südtirol' : (d.lang === 'it' ? 'Alto Adige' : 'South Tyrol'),
            addressCountry: 'IT'
        },
        sameAs: [
            'https://www.linkedin.com/in/daniel-karasani',
            'https://github.com/danielkarasani'
        ]
    };

    const extraHead = `    <link rel="preload" href="images/daniel-karasani-industrial-engineer.webp" as="image" type="image/webp">
    <script type="application/ld+json">${JSON.stringify(personSchema)}</script>`;

    const pillarsHtml = d.hero.pillars.map(p => `<span class="hero-pillar-chip">${p}</span>`).join('\n                    ');
    const highlightsHtml = d.highlights.map(h => `            <div class="highlight-metric">
                <span class="highlight-value">${h.value}</span>
                <span class="highlight-label">${h.label}</span>
            </div>`).join('\n');

    const focusHtml = d.about.focusPillars.map(fp => `                <div class="focus-pillar-card">
                    <span class="focus-pillar-icon">${ICONS[fp.icon]}</span>
                    <h3>${fp.title}</h3>
                </div>`).join('\n');

    const projectsHtml = d.projects.items.map(pr => {
        const extAttr = pr.external ? ' target="_blank" rel="noopener noreferrer"' : '';
        const icon = pr.external ? ICONS.ext : ICONS.arrowRight;
        return `            <article class="project-card">
${renderProjectVisual(pr)}
                <div class="project-content">
                    <span class="project-tagline">${pr.tagline}</span>
                    <h3>${pr.title}</h3>
                    <p>${pr.desc}</p>
                    <div class="project-footer">
                        <span class="project-chip">${pr.chip}</span>
                        <a href="${pr.linkHref}" class="project-link"${extAttr}>${pr.linkLabel} ${icon}</a>
                    </div>
                </div>
            </article>`;
    }).join('\n');

    const sp = d.projects.spotlight;
    const spotlightHtml = `            <article class="project-spotlight">
                <a href="${sp.caseHref}" class="project-spotlight-visual" tabindex="-1" aria-hidden="true">
                    <img src="images/octapse-mockup-${d.lang}.webp" alt="" width="1608" height="1005" loading="lazy" decoding="async">
                </a>
                <div class="project-spotlight-content">
                    <span class="project-tagline">${sp.kicker}</span>
                    <h3><img src="images/octapse-mark.svg" alt="" width="30" height="30" class="project-spotlight-mark"> ${sp.title}</h3>
                    <p class="project-spotlight-status"><span class="status-dot" aria-hidden="true"></span>${sp.status}</p>
                    <p>${sp.desc}</p>
                    <p class="project-spotlight-role">${sp.role}</p>
                    <div class="project-spotlight-chips">${sp.chips.map(c => `<span class="role-skill-pill">${c}</span>`).join('')}</div>
                    <div class="project-spotlight-actions">
                        <a href="${sp.caseHref}" class="btn">${sp.caseLabel}</a>
                        <a href="${sp.siteHref}" target="_blank" rel="noopener noreferrer" class="btn btn-outline">${ICONS.ext} ${sp.siteLabel}</a>
                    </div>
                </div>
            </article>`;

    const schaerRolesHtml = d.experience.schaer.roles.map((r, idx) => {
        const cls = idx === 0 ? 'role-block' : 'sub-role';
        const badges = r.badges.map(b => `<span class="role-badge">${b}</span>`).join('');
        const bullets = r.bullets.map(b => `                                <li>${b}</li>`).join('\n');
        const moreHtml = r.moreBullets ? `
                            <details class="role-details">
                                <summary>${r.moreLabel}</summary>
                                <ul>
${r.moreBullets.map(b => `                                    <li>${b}</li>`).join('\n')}
                                </ul>
                            </details>` : '';
        const skills = r.skills.map(s => `<span class="role-skill-pill">${s}</span>`).join('');
        return `                        <div class="${cls}">
                            <div class="role-header">
                                <h4>${r.title}</h4>
                                <div class="role-badges">${badges}</div>
                            </div>
                            <span class="date-muted">${r.meta}</span>
                            <ul>
${bullets}
                            </ul>${moreHtml}
                            <div class="role-skills">${skills}</div>
                        </div>`;
    }).join('\n');

    const renderEmployerReference = (ref, pad = '                    ') => ref ? `
${pad}<aside class="employer-reference" aria-label="${ref.badge}">
${pad}    <div class="employer-reference-header">
${pad}        <span class="employer-reference-badge">${ICONS.checkBadge} ${ref.badge}</span>
${pad}        <span class="employer-reference-period">${ref.period}</span>
${pad}    </div>
${pad}    <blockquote class="employer-reference-quote">${ref.quote}</blockquote>
${pad}    <p class="employer-reference-note">${ref.originalNote}</p>
${pad}    <div class="employer-reference-footer">
${pad}        <span class="employer-reference-source">${ref.source}</span>
${pad}        <span class="employer-reference-avail">${ref.availability}</span>
${pad}    </div>
${pad}</aside>` : '';

    const schaerRefHtml = renderEmployerReference(d.experience.schaer.reference, '                    ');
    const idal = d.experience.idal;
    const zoeschg = d.experience.traineeships.zoeschg;
    const zoeschgRefHtml = renderEmployerReference(zoeschg.reference, '                        ');
    const frigo = d.experience.traineeships.frigotherm;
    const frigoRefHtml = renderEmployerReference(frigo.reference, '                        ');

    // Placeholder: `onRequest: true` shows a grey "available on request" label. To link a document
    // again, set `url: 'https://...'` (and optionally `linkLabel`) on the certificate; the link then replaces the label.
    const certsHtml = d.education.certs.map(c => {
        const idLine = c.id ? `<span class="cert-id">${d.education.idPrefix} ${c.id}</span>` : '';
        const verify = c.url
            ? `<a href="${c.url}" target="_blank" rel="noopener noreferrer" class="cert-verify-link">${c.linkLabel || d.education.verifyLabel} ${ICONS.ext}</a>`
            : c.onRequest
                ? `<a href="#contact" class="on-request cert-on-request">${d.hero.cvAvail}</a>`
                : '';
        return `                <article class="cert-card">
                    <div class="cert-card-head">
                        <span class="cert-icon">${ICONS[c.icon]}</span>
                        <div>
                            <div class="cert-title">${c.title}</div>
                            <div class="cert-issuer">${c.issuer}</div>
                        </div>
                    </div>
                    ${idLine}
                    <div class="cert-meta-row">
                        <span>${d.education.issuedPrefix}: ${c.date}</span>
                        ${verify}
                    </div>
                </article>`;
    }).join('\n');

    // Long tag lists show the first entries; the rest sits in a native <details>,
    // so everything stays readable without JavaScript and is opened for print.
    const collapseTags = (tags, visible, wrapCls, label) => {
        const cut = tags.length - visible >= 3 ? visible : tags.length;
        const rest = tags.slice(cut);
        return `<div class="${wrapCls}">
                        ${tags.slice(0, cut).join('\n                        ')}
                    </div>${rest.length ? `
                    <details class="role-details tag-details">
                        <summary>${label.replace('{n}', rest.length)}</summary>
                        <div class="${wrapCls}">
                        ${rest.join('\n                        ')}
                        </div>
                    </details>` : ''}`;
    };

    const skillsHtml = d.skills.categories.map(cat => {
        const tags = cat.tags.map(t => `<span class="skill-tag${cat.isLang ? ' skill-tag-lang' : ''}">${t}</span>`);
        return `                <div class="skill-category">
                    <h3>${cat.title}</h3>
                    ${collapseTags(tags, 4, 'skill-tags', d.skills.moreLabel)}
                </div>`;
    }).join('\n');

    const verifiedHtml = d.skills.verifiedItems.map(v => `<span class="role-skill-pill">${v}</span>`).join('');
    const expertiseHtml = collapseTags(d.expertise.tags.map(t => `<span class="keyword-tag">${t}</span>`), 10, 'keyword-cloud', d.expertise.moreLabel);

    return `${renderHead(d, 'index', extraHead)}
${renderNav(d, 'index')}

    <main id="main-content">
    <section class="hero">
        <div class="hero-content">
            <div class="hero-text reveal active">
                <span class="tagline">${d.hero.tagline}</span>
                <h1>${d.hero.h1Line1}<br><span class="typing-container"><span id="typewriter" class="text-gradient typing-text">${d.hero.h1Line2}</span><span class="typing-caret" aria-hidden="true"></span></span></h1>
                <p class="sr-only">${d.hero.rotatorSr}</p>
                <div class="hero-pillars">
                    ${pillarsHtml}
                </div>
                <p class="quote">${d.hero.quote}</p>
                <p>${d.hero.intro}</p>
                <div class="hero-buttons-container">
                    <a href="#experience" class="btn">${d.hero.ctaExp}</a>
                    <a href="#contact" class="btn btn-outline">${d.hero.ctaContact}</a>
                </div>
                <div class="hero-cv-meta">
                    <span class="on-request">${ICONS.download} ${d.hero.cvLabel} · ${d.hero.cvAvail}</span>
                    <a href="#contact" class="hero-cv-link">${ICONS.mail} ${d.hero.cvRequest}</a>
                    <span class="hero-cv-updated">${d.hero.siteUpdated}</span>
                </div>
            </div>
            <div class="hero-image reveal active">
                <img src="images/daniel-karasani-industrial-engineer.webp" alt="Daniel Karasani" width="912" height="895" fetchpriority="high" decoding="async">
            </div>
        </div>
    </section>

    <section class="highlights-strip" aria-label="${d.highlightsAria}">
        <div class="highlights-grid">
${highlightsHtml}
        </div>
    </section>

    <section id="about" class="container reveal">
        <h2>${d.about.heading}</h2>
        <div class="about-prose">
            <p>${d.about.p1}</p>
            <p>${d.about.p2}</p>
            <p class="about-statement">${d.about.statement}</p>
            <div class="focus-pillars-wrap">
                <div class="focus-pillars-title">${d.about.focusHeading}</div>
                <div class="focus-pillars-grid">
${focusHtml}
                </div>
            </div>
            <div style="margin-top: 34px;">
                <a href="${d.pages.about.file}" class="btn">${d.about.cta}</a>
            </div>
        </div>
    </section>

    <section id="projects" class="section-alt">
        <div class="container reveal">
            <h2>${d.projects.heading}</h2>
            <p class="section-lead">${d.projects.lead}</p>
${spotlightHtml}
            <div class="projects-grid">
${projectsHtml}
            </div>
        </div>
    </section>

    <section id="experience" class="container reveal">
        <h2>${d.experience.heading}</h2>
        <p class="section-lead">${d.experience.lead}</p>
        <div class="timeline">
            <article class="timeline-item reveal">
                <div class="timeline-date">${d.experience.schaer.totalDates}</div>
                <div class="timeline-content">
                    <a href="https://www.drschaer.com" target="_blank" rel="noopener noreferrer" class="header-with-logo hover-target">
                        <div class="logo-group">
                            <img src="images/logo-schaer.webp" alt="Dr. Schär Logo" class="entity-logo" loading="lazy" width="200" height="200">
                        </div>
                        <h3 class="entity-title premium-title">Dr. Schär</h3>
                    </a>
${schaerRolesHtml}${schaerRefHtml}
                </div>
            </article>

            <article class="timeline-item reveal">
                <div class="timeline-date">${idal.datePrefix} (<span data-duration-start="2022-02">${idal.durationFallback}</span>)</div>
                <div class="timeline-content">
                    <a href="https://idalbau.github.io/" target="_blank" rel="noopener noreferrer" class="header-with-logo hover-target">
                        <div class="logo-group">
                            <img src="images/logo-idal.webp" alt="IDAL BAU Logo" class="entity-logo logo-v-rect" loading="lazy" width="368" height="458">
                        </div>
                        <h3 class="entity-title premium-title">${idal.company}</h3>
                    </a>
                    <div class="role-block">
                        <div class="role-header">
                            <h4>${idal.role}</h4>
                            <div class="role-badges">${idal.badges.map(b => `<span class="role-badge">${b}</span>`).join('')}</div>
                        </div>
                        <span class="date-muted">${idal.meta}</span>
                        <p>${idal.intro}</p>
                        <ul>
${idal.bullets.map(b => `                            <li>${b}</li>`).join('\n')}
                        </ul>
                        <div class="role-skills">${idal.skills.map(s => `<span class="role-skill-pill">${s}</span>`).join('')}</div>
                    </div>
                </div>
            </article>

            <article class="timeline-item reveal">
                <div class="timeline-date">${d.experience.traineeships.dates}</div>
                <div class="timeline-content">
                    <h3>${d.experience.traineeships.heading}</h3>

                    <div class="sub-role sub-role-first">
                        <a href="https://www.zoeschg.it" target="_blank" rel="noopener noreferrer" class="header-with-logo hover-target">
                            <div class="logo-group">
                                <img src="images/logo-zoeschg.webp" alt="Zoeschg GmbH Logo" class="entity-logo logo-rect" loading="lazy" width="865" height="248">
                            </div>
                            <h4 class="entity-title premium-title">${zoeschg.title}</h4>
                        </a>
                        <div class="role-header">
                            <span class="date-muted">${zoeschg.meta}</span>
                            <div class="role-badges">${zoeschg.badges.map(b => `<span class="role-badge">${b}</span>`).join('')}</div>
                        </div>
                        <ul>
${zoeschg.bullets.map(b => `                            <li>${b}</li>`).join('\n')}
                        </ul>
                        <div class="role-skills">${zoeschg.skills.map(s => `<span class="role-skill-pill">${s}</span>`).join('')}</div>${zoeschgRefHtml}
                    </div>

                    <div class="sub-role">
                        <a href="https://www.frigothermferrari.com" target="_blank" rel="noopener noreferrer" class="header-with-logo hover-target">
                            <div class="logo-group">
                                <img src="images/logo-frigotherm.webp" alt="Frigotherm Ferrari Logo" class="entity-logo logo-rect" loading="lazy" width="600" height="69">
                            </div>
                            <h4 class="entity-title premium-title">${frigo.title}</h4>
                        </a>
                        <div class="role-header">
                            <span class="date-muted">${frigo.meta}</span>
                            <div class="role-badges">${frigo.badges.map(b => `<span class="role-badge">${b}</span>`).join('')}</div>
                        </div>
                        <ul>
${frigo.bullets.map(b => `                            <li>${b}</li>`).join('\n')}
                        </ul>
                        <div class="role-skills">${frigo.skills.map(s => `<span class="role-skill-pill">${s}</span>`).join('')}</div>${frigoRefHtml}
                    </div>
                </div>
            </article>
        </div>
        <p class="trademark-note">${d.experience.trademarkNote} <a href="${d.pages.privacy.file}">${d.experience.trademarkLink}</a></p>
    </section>

    <section id="education" class="section-alt">
        <div class="container reveal">
            <h2>${d.education.heading}</h2>
            <div class="edu-grid">
                <article class="edu-card tilt-card hover-target">
                    <div class="tilt-inner">
                        <a href="https://www.unibz.it" target="_blank" rel="noopener noreferrer" class="header-with-logo hover-target">
                            <div class="logo-group">
                                <img src="images/logo-unibz.webp" alt="${d.education.unibz.name} Logo" class="entity-logo logo-square" loading="lazy" width="500" height="500">
                                <img src="images/logo-unibz-engineering.webp" alt="unibz ${d.education.unibz.faculty} Logo" class="entity-logo" loading="lazy" width="521" height="521">
                            </div>
                            <div>
                                <h3 class="entity-title premium-title">${d.education.unibz.name}</h3>
                                <div class="edu-faculty">${d.education.unibz.faculty}</div>
                            </div>
                        </a>
                        <span class="date">${d.education.unibz.dates}</span>
                        <p>${d.education.unibz.degree}</p>
                        <p>${d.education.unibz.detail}</p>
                        <div class="edu-coursework-title">${d.education.unibz.courseworkTitle}</div>
                        <div class="edu-coursework-chips">
                            ${d.education.unibz.coursework.map(c => `<span class="role-skill-pill">${c}</span>`).join('')}
                        </div>
                        <div class="edu-links">
                            <a href="${d.education.unibz.facultyUrl}" target="_blank" rel="noopener noreferrer">${d.education.unibz.linkFaculty} ${ICONS.ext}</a>
                            <a href="https://www.youtube.com/watch?v=4fD_5m0ijCQ" target="_blank" rel="noopener noreferrer">${d.education.unibz.linkVideo} ${ICONS.ext}</a>
                        </div>
                    </div>
                </article>

                <article class="edu-card tilt-card hover-target">
                    <div class="tilt-inner">
                        <a href="https://www.tfo-meran.it" target="_blank" rel="noopener noreferrer" class="header-with-logo hover-target">
                            <div class="logo-group">
                                <img src="images/logo-tfo.webp" alt="${d.education.tfo.name} Logo" class="entity-logo logo-square" loading="lazy" width="731" height="554">
                            </div>
                            <div>
                                <h3 class="entity-title premium-title">${d.education.tfo.name}</h3>
                                <div class="edu-faculty">${d.education.tfo.faculty}</div>
                            </div>
                        </a>
                        <span class="date">${d.education.tfo.dates}</span>
                        <p>${d.education.tfo.degree}</p>
                        <p>${d.education.tfo.detail}</p>
                        <div class="edu-coursework-title">${d.education.tfo.courseworkTitle}</div>
                        <div class="edu-coursework-chips">
                            ${d.education.tfo.coursework.map(c => `<span class="role-skill-pill">${c}</span>`).join('')}
                        </div>
                        <div class="edu-links">
                            <a href="${d.pages.air.file}">${d.education.tfo.linkProject} ${ICONS.arrowRight}</a>
                        </div>
                    </div>
                </article>
            </div>

            <div class="certs-wrapper">
                <h3 class="certs-heading">${d.education.certsHeading}</h3>
                <div class="cert-grid">
${certsHtml}
                </div>
            </div>
        </div>
    </section>

    <section id="skills" class="container reveal">
        <h2>${d.skills.heading}</h2>
        <div class="skills-grid">
${skillsHtml}
        </div>
        <div class="skill-verified-banner">
            <strong>${ICONS.checkBadge} ${d.skills.verifiedTitle}</strong>
            ${verifiedHtml}
        </div>
    </section>

    <section class="section-alt">
        <div class="container reveal">
            <h2>${d.expertise.heading}</h2>
            <div class="keyword-wrap">
                    ${expertiseHtml}
            </div>
        </div>
    </section>

    <section class="cta-section reveal">
        <h2>${d.cta.heading}</h2>
        <p class="cta-lead">${d.cta.text}</p>
    </section>

    <section id="contact" class="container reveal">
        <h2>${d.contact.heading}</h2>
        <div class="contact-box">
            <form action="https://api.web3forms.com/submit" method="POST">
                <input type="hidden" name="access_key" value="53b801c1-6542-49ee-b808-b7525ba2935f">
                <input type="hidden" name="redirect" value="${d.pages.index.canonical}">
                <input type="checkbox" name="botcheck" style="display:none;" aria-hidden="true" tabindex="-1">

                <div class="form-row">
                    <div class="form-field">
                        <label for="contact-name" class="form-label">${d.contact.nameLabel}</label>
                        <input type="text" name="name" id="contact-name" autocomplete="name" placeholder="${d.contact.namePh}" required>
                    </div>
                    <div class="form-field">
                        <label for="contact-email" class="form-label">${d.contact.emailLabel}</label>
                        <input type="email" name="email" id="contact-email" autocomplete="email" placeholder="${d.contact.emailPh}" required>
                    </div>
                </div>
                <div class="form-field">
                    <label for="contact-message" class="form-label">${d.contact.msgLabel}</label>
                    <textarea name="message" id="contact-message" rows="5" placeholder="${d.contact.msgPh}" required></textarea>
                </div>

                <button type="submit" class="btn contact-submit-btn">${d.contact.submit}</button>
            </form>
        </div>
    </section>
    </main>

${renderFooter(d)}`;
}

function buildAboutPage(d) {
    const blocksHtml = d.aboutPage.blocks.map(b => `            <article class="narrative-block">
                <h2>${b.title}</h2>
                <p>${b.body}</p>
            </article>`).join('\n');

    const focusHtml = d.about.focusPillars.map(fp => `            <div class="focus-pillar-card">
                <span class="focus-pillar-icon">${ICONS[fp.icon]}</span>
                <h3>${fp.title}</h3>
            </div>`).join('\n');

    return `${renderHead(d, 'about')}
${renderNav(d, 'about')}

    <main id="main-content">
    <section class="about-split">
        <div class="about-visual reveal active">
            <img src="images/daniel-fullbody.webp" alt="Daniel Karasani" width="680" height="1050" fetchpriority="high" decoding="async">
        </div>
        <div class="about-narrative reveal active">
            <h1>${d.aboutPage.h1}</h1>
${blocksHtml}
            <div class="focus-pillars-wrap" style="margin-top: 28px;">
                <div class="focus-pillars-title">${d.about.focusHeading}</div>
                <div class="focus-pillars-grid" style="grid-template-columns: repeat(auto-fit, minmax(min(100%, 220px), 1fr));">
${focusHtml}
                </div>
            </div>
            <div class="about-cta-group">
                <a href="${d.pages.index.file}#contact" class="btn">${d.aboutPage.ctaContact}</a>
                <a href="${d.pages.index.file}#experience" class="btn btn-outline">${d.aboutPage.ctaTimeline}</a>
            </div>
        </div>
    </section>
    </main>

${renderFooter(d)}`;
}

function buildAirPage(d) {
    const a = d.airPage;
    const articleSchema = {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        headline: a.h1,
        description: d.pages.air.description,
        author: { '@type': 'Person', name: 'Daniel Karasani', url: `${SITE_URL}/` },
        image: `${SITE_URL}/images/air-analyzer-real-front.webp`,
        inLanguage: d.lang
    };

    const specsHtml = a.specs.map(s => `            <div class="spec-item">
                <span class="spec-label">${s.label}</span>
                <span class="spec-value">${s.value}</span>
            </div>`).join('\n');

    const galleryHtml = a.gallery.map(g => `            <button type="button" class="gallery-trigger" aria-label="${g.alt}">
                <img src="${g.src}" alt="${g.alt}" class="gallery-img${g.cad ? ' gallery-img-cad' : ''}" width="${g.w}" height="${g.h}" loading="lazy" decoding="async">
                <span class="gallery-caption-bar">${g.cap}</span>
            </button>`).join('\n');

    return `${renderHead(d, 'air', `    <script type="application/ld+json">${JSON.stringify(articleSchema)}</script>`)}
${renderNav(d, 'air')}

    <main id="main-content">
    <section class="hero case-study-hero">
        <div class="container reveal active">
            <span class="tagline">${a.tagline}</span>
            <h1>${a.h1}</h1>
            <p class="quote">${a.quote}</p>
        </div>
    </section>

    <article class="case-study-body reveal active">
        <div class="spec-strip">
${specsHtml}
        </div>

        <p class="case-study-intro">${a.intro}</p>

        <h2>${a.s1Title}</h2>
        <p>${a.s1Text}</p>
        <ul>
${a.s1List.map(i => `            <li>${i}</li>`).join('\n')}
        </ul>

        <h2>${a.s2Title}</h2>
        <p style="font-size:0.92rem; margin-bottom:12px;">${a.galleryHint}</p>
        <div class="project-gallery">
${galleryHtml}
        </div>

        <h2>${a.s3Title}</h2>
        <ul>
${a.s3List.map(i => `            <li>${i}</li>`).join('\n')}
        </ul>

        <h2>${a.s4Title}</h2>
        <p>${a.s4Text}</p>
        <ul>
${a.s4List.map(i => `            <li>${i}</li>`).join('\n')}
        </ul>

        <h2>${a.s5Title}</h2>
        <p>${a.s5Text}</p>
        <ul>
${a.s5List.map(i => `            <li>${i}</li>`).join('\n')}
        </ul>

        <div class="case-study-actions">
            <span class="btn btn-unavailable">${a.docLabel}</span>
            <a href="${d.pages.index.file}#contact" class="btn btn-outline">${ICONS.mail} ${a.docRequest}</a>
        </div>
    </article>
    </main>

${renderFooter(d)}`;
}

function buildBlogPage(d) {
    const b = d.blogPage;
    const filtersHtml = b.filters.map((f, idx) =>
        `            <button type="button" class="filter-btn${idx === 0 ? ' active' : ''}" data-filter="${f.val}" aria-pressed="${idx === 0 ? 'true' : 'false'}">${f.label}</button>`
    ).join('\n');

    const sortsHtml = b.sorts.map(s => `                    <option value="${s.val}">${s.label}</option>`).join('\n');

    const cardsHtml = POSTS.filter(p => p.languages.includes(d.lang)).map(p => `            <a href="${postFile(p, d)}" data-category="${escAttr(p.category)}" data-post-files="${escAttr(Object.values(p.files).concat(p.id).join(' '))}" class="blog-card hover-target">
                <div class="blog-card-meta">
                    <span class="blog-date">${escHtml(p.date[d.lang])}</span>
                    <span class="blog-read-time">${escHtml(p.readTime[d.lang])}</span>
                </div>
                <h3>${escHtml(p.title[d.lang])}</h3>
                <p>${escHtml(p.description[d.lang])}</p>
                <span class="project-link">${b.readCta} ${ICONS.arrowRight}</span>
            </a>`).join('\n');

    return `${renderHead(d, 'blog')}
${renderNav(d, 'blog')}

    <main id="main-content">
    <section class="hero case-study-hero">
        <div class="container reveal active">
            <span class="tagline">${b.tagline}</span>
            <h1>${b.h1}</h1>
            <p class="quote">${b.quote}</p>
        </div>
    </section>

    <section class="container blog-section reveal active">
        <div class="category-filters" role="group" aria-label="${b.filterAria}">
${filtersHtml}
        </div>
        <div class="blog-controls-wrapper">
            <div class="blog-search-box">
                <input type="text" id="blogSearchInput" aria-label="${b.searchAria}" placeholder="${b.searchPh}">
                <span class="search-icon">${ICONS.search}</span>
            </div>
            <div class="blog-sort-box">
                <label for="blogSortSelect">${b.sortLabel}</label>
                <select id="blogSortSelect" class="blog-sort-select">
${sortsHtml}
                </select>
            </div>
        </div>
        <h2 class="sr-only">${b.listHeading}</h2>
        <div class="blog-grid">
${cardsHtml}
        </div>
    </section>
    </main>

${renderFooter(d)}`;
}

function buildPrivacyPage(d) {
    const pr = d.privacyPage;
    const sectionsHtml = pr.sections.map(s => `        <h2>${s.title}</h2>
        ${s.body}`).join('\n\n');

    return `${renderHead(d, 'privacy')}
${renderNav(d, 'privacy')}

    <main id="main-content">
    <section class="hero case-study-hero">
        <div class="container reveal active">
            <span class="tagline">${pr.tagline}</span>
            <h1>${pr.h1}</h1>
            <p class="quote">${pr.quote}</p>
        </div>
    </section>

    <article class="case-study-body reveal active">
        <p class="case-study-intro">${pr.intro}</p>

${sectionsHtml}

        <div class="case-study-actions">
            <a href="${d.pages.index.file}" class="btn">${pr.ctaHome}</a>
            <a href="${d.pages.index.file}#contact" class="btn btn-outline">${pr.ctaContact}</a>
        </div>
    </article>
    </main>

${renderFooter(d)}`;
}

function buildBetaPage() {
    const d = DATA.en;
    const airPr = d.projects.items[0];
    const galleryHtml = d.airPage.gallery.map(g => `                    <button type="button" class="gallery-trigger" aria-label="${g.alt}">
                        <img src="${g.src}" alt="${g.alt}" class="gallery-img${g.cad ? ' gallery-img-cad' : ''}" width="${g.w}" height="${g.h}" loading="lazy" decoding="async">
                        <span class="gallery-caption-bar">${g.cap}</span>
                    </button>`).join('\n');

    return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Beta Lab: Experimental Feature Sandbox | Daniel Karasani</title>
    <meta name="description" content="Private experimental sandbox for testing UI prototypes, typewriter variations, hero CTA layouts, and browser behaviour before promoting changes to production.">
    <meta name="robots" content="noindex, nofollow">
    <link rel="icon" type="image/svg+xml" href="DanielKarasani-favcon.svg">
    <link rel="icon" type="image/png" sizes="32x32" href="favicon_io/favicon-32x32.png">
    <link rel="apple-touch-icon" sizes="180x180" href="favicon_io/apple-touch-icon.png">
    <link rel="manifest" href="manifest.json">
    <meta name="theme-color" content="#c89b72">
    <link rel="preload" href="fonts/inter-latin.woff2" as="font" type="font/woff2" crossorigin>
    <link rel="preload" href="fonts/outfit-latin.woff2" as="font" type="font/woff2" crossorigin>
    <style id="critical-path-css">${CRITICAL_CSS}</style>
    <link rel="stylesheet" href="styles.css?v=24">
    <script src="script.js?v=24" defer></script>
    <script>
        (function(){
            var t=null,skip=false,fx=null;
            try{t=localStorage.getItem('theme');skip=sessionStorage.getItem('preloader-completed')==='true';fx=localStorage.getItem('fx-mode');}catch(e){}
            var dark=window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches;
            var rm=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            if(t==='dark'||(!t&&dark))document.documentElement.classList.add('dark-theme');
            if(fx==='minimal'||(!fx&&rm)){document.documentElement.classList.add('minimal-mode','preloader-skipped');}
            else{if(fx==='full'){document.documentElement.classList.add('fx-force-full');}if(skip){document.documentElement.classList.add('preloader-skipped');}}
            function hide(){var p=document.getElementById('preloader');if(p&&(!document.body||!document.body.classList.contains('loaded'))){if(document.body)document.body.classList.add('loaded');try{sessionStorage.setItem('preloader-completed','true');}catch(e){}}}
            setTimeout(hide,1500);
        })();
    </script>
    <noscript>
        <style>
            #preloader,.cursor-outline,#search-toggle,#fx-toggle,#theme-toggle,.hamburger-menu,#back-to-top{display:none!important}
            .reveal{opacity:1!important;transform:none!important}
            .project-slideshow .project-slide:first-child{opacity:1!important}
        </style>
    </noscript>
</head>
<body>
    <script>(function(){try{var t=localStorage.getItem('theme');var d=window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches;if(t==='dark'||(!t&&d))document.body.classList.add('dark-theme');}catch(e){}})();</script>

    <a href="#main-content" class="skip-link">Skip to main content</a>

    <div id="preloader" aria-hidden="true">
        <div class="loader-text">INITIALISING BETA LAB...</div>
        <div class="loader-bar"><div class="loader-fill"></div></div>
    </div>

    <div class="cursor-outline" aria-hidden="true"></div>

    <nav aria-label="Beta Lab navigation">
        <div class="nav-container">
            <a href="index.html?lang=en" class="logo">Daniel<span class="logo-last-name">&nbsp;Karasani</span><span class="logo-dot">.</span></a>
            <ul class="nav-links">
                <li><a href="index.html?lang=en">Home</a></li>
                <li><a href="about.html">About</a></li>
                <li><a href="air-analyzer.html">Air Analyser</a></li>
                <li><a href="blog.html">Blog</a></li>
                <li><a href="beta.html" aria-current="page" class="nav-active">Beta Lab</a></li>
            </ul>
            <div class="nav-utilities">
                <div class="lang-switcher">
                    <a href="index.html?lang=en" data-lang="en" aria-label="Switch language to English">EN</a>
                    <span class="divider" aria-hidden="true">|</span>
                    <a href="index-de.html" data-lang="de" aria-label="Switch language to German">DE</a>
                    <span class="divider" aria-hidden="true">|</span>
                    <a href="index-it.html" data-lang="it" aria-label="Switch language to Italian">IT</a>
                </div>
                <button type="button" id="search-toggle" class="nav-icon-btn" aria-label="Search site (Ctrl+K)">${ICONS.search}</button>
                <button type="button" id="fx-toggle" class="nav-icon-btn" aria-label="${d.fxAria}" title="${d.fxAria}" aria-pressed="true">${ICONS.sparkles}</button>
                <button type="button" id="theme-toggle" class="nav-icon-btn" aria-label="Toggle light and dark theme" aria-pressed="false">${ICONS.moon}</button>
                <button type="button" class="hamburger-menu" aria-label="Toggle navigation menu" aria-expanded="false">
                    <span></span><span></span><span></span>
                </button>
            </div>
        </div>
        <div class="scroll-progress-bar" role="presentation" aria-hidden="true"><div class="scroll-progress-fill"></div></div>
    </nav>

    <main id="main-content">
    <section class="hero case-study-hero">
        <div class="container reveal active">
            <span class="tagline">${ICONS.flask} Unlisted Sandbox · Noindex</span>
            <h1>Beta Testing Lab</h1>
            <p class="quote">Preview experimental UI, typewriter modes, CTA layouts, and interactive features live before promoting them to production.</p>
        </div>
    </section>

    <div id="beta-lab-root">
        <div class="beta-toolbar">
            <div class="beta-toolbar-inner">
                <div class="beta-jump-links">
                    <a href="#lab-hero" class="beta-jump-link">1. Hero Typewriter &amp; CTA (#11, #13, //)</a>
                    <a href="#lab-slideshow" class="beta-jump-link">2. Real PDF Slideshow (#1)</a>
                    <a href="#lab-telemetry" class="beta-jump-link">3. Diagnostics &amp; Effects (#2, #5)</a>
                </div>
                <div class="beta-segmented" role="group" aria-label="Preview language">
                    <button type="button" class="beta-seg-btn active" data-beta-lang data-val="en" aria-pressed="true">Preview: EN</button>
                    <button type="button" class="beta-seg-btn" data-beta-lang data-val="de" aria-pressed="false">Preview: DE</button>
                    <button type="button" class="beta-seg-btn" data-beta-lang data-val="it" aria-pressed="false">Preview: IT</button>
                </div>
            </div>
        </div>

        <section id="lab-hero" class="container reveal active" style="padding-top: 42px; padding-bottom: 24px;">
            <div class="beta-panel">
                <div class="beta-panel-head">
                    <div>
                        <span class="beta-badge">Experiment #11 · #13 · // Sub-Line</span>
                        <h2>Hero Typewriter &amp; CTA Layout Playground</h2>
                        <p class="beta-panel-desc">Compare the current production Hero against <strong>#11</strong> (adding “Curious Learner.” &amp; “Problem Solver.”), the prominent <strong><code>// ... |</code></strong> typewriter line underneath, Dual Mode (both simultaneously), and <strong>#13</strong> (Classic 3-button CTA layout with CV “Last updated” subtitle).</p>
                    </div>
                </div>

                <div class="beta-controls-grid">
                    <div class="beta-control-group">
                        <span class="beta-control-label">Typewriter Mode</span>
                        <div class="beta-segmented" role="group" aria-label="Typewriter mode">
                            <button type="button" class="beta-seg-btn" data-beta-tw data-val="production" aria-pressed="false">Production (H1 · 5)</button>
                            <button type="button" class="beta-seg-btn active" data-beta-tw data-val="expanded-11" aria-pressed="true">#11 Expanded (H1 · 7)</button>
                            <button type="button" class="beta-seg-btn" data-beta-tw data-val="subline" aria-pressed="false">Static H1 + // ... |</button>
                            <button type="button" class="beta-seg-btn" data-beta-tw data-val="dual" aria-pressed="false">Dual (H1 + // ... |)</button>
                        </div>
                    </div>

                    <div class="beta-control-group">
                        <span class="beta-control-label">Typing Cadence</span>
                        <div class="beta-segmented" role="group" aria-label="Typing speed">
                            <button type="button" class="beta-seg-btn" data-beta-speed data-val="fast" aria-pressed="false">Fast</button>
                            <button type="button" class="beta-seg-btn active" data-beta-speed data-val="balanced" aria-pressed="true">Balanced</button>
                            <button type="button" class="beta-seg-btn" data-beta-speed data-val="calm" aria-pressed="false">Calm</button>
                        </div>
                    </div>

                    <div class="beta-control-group">
                        <span class="beta-control-label">Hero CTA &amp; CV Layout (#13)</span>
                        <div class="beta-segmented" role="group" aria-label="Hero CTA layout">
                            <button type="button" class="beta-seg-btn" data-beta-cta data-val="current" aria-pressed="false">Current (2 Btns + Strip)</button>
                            <button type="button" class="beta-seg-btn active" data-beta-cta data-val="classic-13" aria-pressed="true">#13 Classic (3 Btns + Sub)</button>
                            <button type="button" class="beta-seg-btn" data-beta-cta data-val="hybrid" aria-pressed="false">Hybrid (Exp + CV request)</button>
                        </div>
                    </div>
                </div>

                <div class="beta-stage">
                    <div class="hero">
                        <div class="hero-content">
                            <div class="hero-text reveal active">
                                <span id="beta-hero-tagline" class="tagline">${d.hero.tagline}</span>
                                <h1><span id="beta-h1-line1">${d.hero.h1Line1}</span><br><span class="typing-container"><span id="beta-h1-tw" class="text-gradient typing-text">${d.hero.h1Line2}</span><span id="beta-h1-caret" class="typing-caret" aria-hidden="true"></span></span></h1>
                                <div id="beta-sub-tw-wrap" class="hero-sub-typewriter" hidden>
                                    <span class="hero-sub-prefix" aria-hidden="true">//</span>
                                    <span id="beta-sub-tw">Automating industrial systems</span>
                                    <span class="hero-sub-caret" aria-hidden="true"></span>
                                </div>
                                <div id="beta-hero-pillars" class="hero-pillars"></div>
                                <p id="beta-hero-quote" class="quote">${d.hero.quote}</p>
                                <p id="beta-hero-intro">${d.hero.intro}</p>
                                <div id="beta-hero-cta-slot"></div>
                            </div>
                            <div class="hero-image reveal active">
                                <img src="images/daniel-karasani-industrial-engineer.webp" alt="Daniel Karasani" width="912" height="895" decoding="async">
                            </div>
                        </div>
                    </div>
                </div>

                <div id="beta-phrase-strip" class="beta-phrase-strip" aria-live="polite"></div>
            </div>
        </section>

        <section id="lab-slideshow" class="container reveal active" style="padding-top: 12px; padding-bottom: 24px;">
            <div class="beta-panel">
                <div class="beta-panel-head">
                    <div>
                        <span class="beta-badge">Live Feature #1 · Authentic PDF Media</span>
                        <h2>Air Analyser Real PDF Slideshow &amp; Framing Tester</h2>
                        <p class="beta-panel-desc">All AI-generated Air Analyser renders have been archived and replaced with real hardware photos, EAGLE PCB layouts, and schematics extracted directly from your 2021 Matura PDF. Test slideshow cadence and CAD framing below (hover pauses playback; dots let visitors jump directly).</p>
                    </div>
                </div>

                <div class="beta-controls-grid">
                    <div class="beta-control-group">
                        <span class="beta-control-label">Slide Interval</span>
                        <div class="beta-segmented" role="group" aria-label="Slideshow interval">
                            <button type="button" class="beta-seg-btn" data-beta-slide-ms="2500" aria-pressed="false">2.5s Fast</button>
                            <button type="button" class="beta-seg-btn active" data-beta-slide-ms="3600" aria-pressed="true">3.6s Default</button>
                            <button type="button" class="beta-seg-btn" data-beta-slide-ms="5500" aria-pressed="false">5.5s Calm</button>
                            <button type="button" class="beta-seg-btn" data-beta-slide-ms="0" aria-pressed="false">Paused</button>
                        </div>
                    </div>
                    <div class="beta-control-group">
                        <span class="beta-control-label">EAGLE PCB / Schematic Framing</span>
                        <div class="beta-segmented" role="group" aria-label="CAD framing mode">
                            <button type="button" class="beta-seg-btn active" data-beta-slide-fit="contain" aria-pressed="true">Contain (Full PCB &amp; Traces)</button>
                            <button type="button" class="beta-seg-btn" data-beta-slide-fit="cover" aria-pressed="false">Cover (Edge-to-Edge Zoom)</button>
                        </div>
                    </div>
                </div>

                <div class="beta-slideshow-layout">
                    <article class="project-card">
${renderProjectVisual(airPr, 'beta-air-slideshow')}
                        <div class="project-content">
                            <span class="project-tagline">${airPr.tagline}</span>
                            <h3>${airPr.title}</h3>
                            <p>${airPr.desc}</p>
                            <div class="project-footer">
                                <span class="project-chip">${airPr.chip}</span>
                                <a href="${airPr.linkHref}" class="project-link">${airPr.linkLabel} ${ICONS.arrowRight}</a>
                            </div>
                        </div>
                    </article>

                    <div>
                        <p style="font-size: 0.9rem; margin-bottom: 12px; color: var(--text-muted);">All 6 authentic extracted visuals (click any thumbnail to inspect in the full-resolution lightbox):</p>
                        <div class="project-gallery" style="margin: 0;">
${galleryHtml}
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <section id="lab-telemetry" class="container reveal active" style="padding-top: 12px; padding-bottom: 64px;">
            <div class="beta-panel">
                <div class="beta-panel-head">
                    <div>
                        <span class="beta-badge">Diagnostics · #2 Redirect · #5 Analytics · Effects</span>
                        <h2>Browser Telemetry, Storage &amp; Effects Sandbox</h2>
                        <p class="beta-panel-desc">Verify Firefox privacy-mode animation preservation, test saved language redirect (<code>localStorage.lang</code>), inspect active Service Worker caches, or replay the first-visit preloader on demand.</p>
                    </div>
                </div>

                <div class="beta-telemetry-grid">
                    <div class="beta-telemetry-card">
                        <div class="beta-telemetry-label">Viewport &amp; Pointer</div>
                        <div id="tel-viewport" class="beta-telemetry-val">Detecting...</div>
                        <div class="beta-telemetry-note">Cursor halo activates above 990px with a fine pointer.</div>
                    </div>
                    <div class="beta-telemetry-card">
                        <div class="beta-telemetry-label">prefers-reduced-motion</div>
                        <div id="tel-motion" class="beta-telemetry-val">Detecting...</div>
                        <div class="beta-telemetry-note">Honours OS reduced-motion by default, overrideable anytime via the header Effects button.</div>
                    </div>
                    <div class="beta-telemetry-card">
                        <div class="beta-telemetry-label">Saved Language (#2)</div>
                        <div id="tel-lang" class="beta-telemetry-val">Detecting...</div>
                        <div class="beta-telemetry-note">Auto-redirects external visits on <code>index.html</code> to DE or IT when set.</div>
                    </div>
                    <div class="beta-telemetry-card">
                        <div class="beta-telemetry-label">Service Worker Cache</div>
                        <div id="tel-sw" class="beta-telemetry-val">Checking...</div>
                        <div class="beta-telemetry-note">Network-First for HTML/JS/CSS/JSON ensures instant updates.</div>
                    </div>
                    <div class="beta-telemetry-card">
                        <div class="beta-telemetry-label">Cookieless Analytics (#5)</div>
                        <div id="tel-gc" class="beta-telemetry-val">Checking...</div>
                        <div class="beta-telemetry-note">Counts page views and events with zero cookies.</div>
                    </div>
                </div>

                <div class="beta-action-row">
                    <button type="button" class="btn btn-sm" data-set-saved-lang="de">Save Lang: DE</button>
                    <button type="button" class="btn btn-sm btn-outline" data-set-saved-lang="it">Save Lang: IT</button>
                    <button type="button" class="btn btn-sm btn-outline" data-set-saved-lang="en">Save Lang: EN</button>
                    <button type="button" class="btn btn-sm btn-outline" data-set-saved-lang="clear">Clear Saved Lang</button>
                    <a href="index.html" class="btn btn-sm btn-outline">Test index.html Redirect ${ICONS.arrowRight}</a>
                    <button type="button" id="beta-replay-preloader" class="btn btn-sm btn-outline">Replay Preloader</button>
                </div>
                <div id="beta-status-log" class="beta-status-log" role="status">Ready: adjust any toggle above to preview live changes.</div>

                <div class="edu-grid" style="margin-top: 26px;">
                    <article class="edu-card tilt-card hover-target">
                        <div class="tilt-inner">
                            <span class="header-with-logo hover-target" style="cursor: default;">
                                <div class="logo-group">
                                    <img src="images/logo-unibz.webp" alt="unibz Logo" class="entity-logo logo-square" loading="lazy" width="500" height="500">
                                    <img src="images/logo-unibz-engineering.webp" alt="Faculty of Engineering Logo" class="entity-logo" loading="lazy" width="521" height="521">
                                </div>
                                <div>
                                    <h3 class="entity-title premium-title">3D Tilt + Metallic Shine Test</h3>
                                    <div class="edu-faculty">Hover across this card to test ±10° perspective &amp; dual-logo slide</div>
                                </div>
                            </span>
                            <p style="margin-top: 10px;">This card mirrors the Education section’s 3D tilt, <code>translateZ(30px)</code> depth, sweeping left accent bar, metallic gradient title, and dual-logo slide-apart micro-interaction.</p>
                        </div>
                    </article>
                </div>
            </div>
        </section>
    </div>
    </main>

${renderFooter(d)}`;
}

function build404Page() {
    return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>404: Page Not Found | Daniel Karasani</title>
    <meta name="robots" content="noindex">
    <link rel="icon" type="image/svg+xml" href="/DanielKarasani-favcon.svg">
    <link rel="manifest" href="/manifest.json">
    <meta name="theme-color" content="#c89b72">
    <link rel="stylesheet" href="/styles.css?v=24">
    <script>
        (function(){
            var t=null;try{t=localStorage.getItem('theme');}catch(e){}
            if(t==='dark'||(!t&&window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches)){
                document.documentElement.classList.add('dark-theme');
            }
        })();
    </script>
</head>
<body>
    <main class="container" style="min-height:100vh;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;">
        <span class="tagline">Error 404</span>
        <h1>Page Not Found</h1>
        <p style="max-width:520px;margin-bottom:28px;">The page you requested could not be found. / Die angeforderte Seite wurde nicht gefunden. / La pagina richiesta non è stata trovata.</p>
        <div style="display:flex;flex-wrap:wrap;gap:12px;justify-content:center;">
            <a href="/index.html?lang=en" class="btn">English Home</a>
            <a href="/index-de.html" class="btn btn-outline">Deutsch Startseite</a>
            <a href="/index-it.html" class="btn btn-outline">Italiano Home</a>
        </div>
    </main>
</body>
</html>`;
}

function buildSitemap() {
    const groups = [
        { key: 'index', freq: 'monthly', prio: '1.0' },
        { key: 'about', freq: 'monthly', prio: '0.8' },
        { key: 'air', freq: 'monthly', prio: '0.8' },
        { key: 'blog', freq: 'weekly', prio: '0.8' },
        { key: 'privacy', freq: 'yearly', prio: '0.4' },
        ...POSTS.map(post => ({ key: postKey(post), freq: 'yearly', prio: '0.7' }))
    ];

    const entries = [];
    for (const g of groups) {
        const alts = ['en', 'de', 'it']
            .map(l => `    <xhtml:link rel="alternate" hreflang="${l}" href="${DATA[l].pages[g.key].canonical}" />`)
            .join('\n') + `\n    <xhtml:link rel="alternate" hreflang="x-default" href="${DATA.en.pages[g.key].canonical}" />`;

        for (const l of ['en', 'de', 'it']) {
            entries.push(`  <url>
    <loc>${DATA[l].pages[g.key].canonical}</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>${g.freq}</changefreq>
    <priority>${l === 'en' ? g.prio : (g.key === 'index' ? '0.9' : g.prio)}</priority>
${alts}
  </url>`);
        }
    }

    entries.push(`  <url>
    <loc>${SITE_URL}/browser-markdown-editor/index.html</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>`);

    return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join('\n')}
</urlset>
`;
}

function main() {
    registerPostPages();
    for (const lang of ['en', 'de', 'it']) {
        const d = DATA[lang];
        fs.writeFileSync(path.join(ROOT, d.pages.index.file), buildIndexPage(d) + '\n', 'utf8');
        fs.writeFileSync(path.join(ROOT, d.pages.about.file), buildAboutPage(d) + '\n', 'utf8');
        fs.writeFileSync(path.join(ROOT, d.pages.air.file), buildAirPage(d) + '\n', 'utf8');
        fs.writeFileSync(path.join(ROOT, d.pages.blog.file), buildBlogPage(d) + '\n', 'utf8');
        fs.writeFileSync(path.join(ROOT, d.pages.privacy.file), buildPrivacyPage(d) + '\n', 'utf8');
        for (const post of POSTS) {
            fs.writeFileSync(path.join(ROOT, postFile(post, d)), buildPostPage(d, post) + '\n', 'utf8');
        }
        console.log(`Built [${lang.toUpperCase()}]: ${d.pages.index.file}, ${d.pages.about.file}, ${d.pages.air.file}, ${d.pages.blog.file}, ${d.pages.privacy.file} + ${POSTS.length} article pages`);
    }
    fs.writeFileSync(path.join(ROOT, 'beta.html'), buildBetaPage() + '\n', 'utf8');
    fs.writeFileSync(path.join(ROOT, '404.html'), build404Page() + '\n', 'utf8');
    fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), buildSitemap(), 'utf8');
    console.log('Built: beta.html, 404.html, sitemap.xml');
}

main();
