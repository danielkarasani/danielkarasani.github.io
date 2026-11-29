const CACHE_PREFIX = 'daniel-portfolio-cache-';
const CACHE_NAME = 'daniel-portfolio-cache-v7';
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
  './images/daniel-fullbody.webp'
];

// Install Event: Pre-cache static shell
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        // Cache assets individually so a single missing asset cannot fail installation
        return Promise.allSettled(
          PRECACHE_ASSETS.map((asset) => {
            return cache.add(asset).catch((err) => {
              console.warn(`[Service Worker] Failed to pre-cache asset: ${asset}`, err);
            });
          })
        );
      })
      .then(() => self.skipWaiting())
  );
});

// Activate Event: Cleanup only old portfolio caches (never touch other sub-app caches)
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames
          .filter((cache) => cache.startsWith(CACHE_PREFIX) && cache !== CACHE_NAME)
          .map((cache) => caches.delete(cache))
      );
    }).then(() => self.clients.claim())
  );
});

// Fetch Event: Stale-While-Revalidate strategy
self.addEventListener('fetch', (event) => {
  // Only handle GET requests
  if (event.request.method !== 'GET') return;

  const url = new URL(event.request.url);

  // Avoid intercepting third-party APIs or the Markdown Editor sub-app
  const isSelfOrigin = url.origin === self.location.origin;
  if (isSelfOrigin && url.pathname.includes('/browser-markdown-editor/')) return;

  const isGoogleFont = url.hostname === 'fonts.gstatic.com' || url.hostname === 'fonts.googleapis.com';
  const isCDN = url.hostname === 'cdnjs.cloudflare.com' || url.hostname === 'cdn.jsdelivr.net';

  if (!isSelfOrigin && !isGoogleFont && !isCDN) return;

  const isHtmlRequest =
    event.request.mode === 'navigate' ||
    (event.request.headers.get('accept') || '').includes('text/html');

  event.respondWith(
    caches.open(CACHE_NAME).then((cache) => {
      const matchOptions = isHtmlRequest ? { ignoreSearch: true } : undefined;
      return cache.match(event.request, matchOptions).then((cachedResponse) => {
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
          // Revalidate silently in the background without leaking unhandled rejections offline
          event.waitUntil(fetchPromise.catch(() => {}));
          return cachedResponse;
        }

        return fetchPromise.catch((err) => {
          if (isHtmlRequest) {
            const requestUrl = event.request.url;
            let fallbackPage = './index.html';
            if (requestUrl.includes('-de.')) fallbackPage = './index-de.html';
            else if (requestUrl.includes('-it.')) fallbackPage = './index-it.html';
            return cache.match(fallbackPage);
          }
          throw err;
        });
      });
    })
  );
});
