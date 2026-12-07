const CACHE_PREFIX = 'daniel-portfolio-cache-';
const CACHE_NAME = 'daniel-portfolio-cache-v16';
const PRECACHE_ASSETS = [
  './',
  './index.html',
  './index-de.html',
  './index-it.html',
  './about.html',
  './about-de.html',
  './about-it.html',
  './blog.html',
  './blog-de.html',
  './blog-it.html',
  './air-analyzer.html',
  './air-analyzer-de.html',
  './air-analyzer-it.html',
  './privacy.html',
  './privacy-de.html',
  './privacy-it.html',
  './404.html',
  './styles.css',
  './script.js',
  './manifest.json',
  './blog-posts.json',
  './DanielKarasani-favcon.svg',
  './favicon.ico',
  './images/logo-schaer.webp',
  './images/logo-unibz-engineering.webp',
  './images/logo-unibz.webp',
  './images/logo-tfo.webp',
  './images/logo-idal.webp',
  './images/logo-zoeschg.webp',
  './images/logo-frigotherm.webp',
  './images/daniel-karasani-industrial-engineer.webp',
  './images/daniel-fullbody.webp',
  './images/air-analyzer-real-front.webp',
  './images/markdown-editor-preview.webp'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => Promise.allSettled(
        PRECACHE_ASSETS.map((asset) => cache.add(asset).catch(() => {}))
      ))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => Promise.all(
      cacheNames
        .filter((cache) => cache.startsWith(CACHE_PREFIX) && cache !== CACHE_NAME)
        .map((cache) => caches.delete(cache))
    )).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  if (event.request.cache === 'only-if-cached' && event.request.mode !== 'same-origin') return;
  const purpose = (
    event.request.headers.get('x-moz') ||
    event.request.headers.get('purpose') ||
    event.request.headers.get('sec-purpose') ||
    ''
  ).toLowerCase();
  if (purpose.includes('prefetch')) return;

  const url = new URL(event.request.url);
  const isSelfOrigin = url.origin === self.location.origin;
  if (isSelfOrigin && url.pathname.includes('/browser-markdown-editor/')) return;
  // Let browser <link rel="prefetch"> HTML hints use the native HTTP prefetch cache
  if (isSelfOrigin && /\.html?$/i.test(url.pathname) && event.request.mode !== 'navigate') return;

  const isGoogleFont = url.hostname === 'fonts.gstatic.com' || url.hostname === 'fonts.googleapis.com';
  const isCDN = url.hostname === 'cdnjs.cloudflare.com' || url.hostname === 'cdn.jsdelivr.net';
  if (!isSelfOrigin && !isGoogleFont && !isCDN) return;

  const isHtmlRequest = event.request.mode === 'navigate';
  const isCoreCodeAsset = isSelfOrigin && /\.(js|css|json)$/i.test(url.pathname);

  // Network-First for HTML navigation and core JS/CSS/JSON so deployments take effect immediately
  if (isHtmlRequest || isCoreCodeAsset) {
    event.respondWith(
      caches.open(CACHE_NAME)
        .then((cache) =>
          fetch(event.request)
            .then((networkResponse) => {
              if (networkResponse && networkResponse.ok && networkResponse.type === 'basic') {
                cache.put(event.request, networkResponse.clone()).catch(() => {});
              }
              return networkResponse;
            })
            .catch(() =>
              cache.match(event.request, { ignoreSearch: true }).then((cached) => {
                if (cached) return cached;
                if (!isHtmlRequest) return new Response('', { status: 504, statusText: 'Offline' });
                let fallback = './index.html';
                if (url.pathname.includes('-de.')) fallback = './index-de.html';
                else if (url.pathname.includes('-it.')) fallback = './index-it.html';
                return cache.match(fallback).then((fb) => fb || new Response('Offline', { status: 503, statusText: 'Offline' }));
              })
            )
        )
        .catch(() => fetch(event.request))
    );
    return;
  }

  // Stale-While-Revalidate for images, icons, and fonts
  event.respondWith(
    caches.open(CACHE_NAME).then((cache) =>
      cache.match(event.request).then((cachedResponse) => {
        const fetchPromise = fetch(event.request).then((networkResponse) => {
          if (
            networkResponse &&
            networkResponse.ok &&
            (networkResponse.type === 'basic' || networkResponse.type === 'cors')
          ) {
            cache.put(event.request, networkResponse.clone()).catch(() => {});
          }
          return networkResponse;
        });

        if (cachedResponse) {
          event.waitUntil(fetchPromise.catch(() => {}));
          return cachedResponse;
        }
        return fetchPromise;
      })
    )
  );
});
