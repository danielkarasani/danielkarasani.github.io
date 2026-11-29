const CACHE_PREFIX = 'markdown-editor-cache-';
const CACHE_NAME = 'markdown-editor-cache-v2';
const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './manifest.json',
  '../DanielKarasani-favcon.svg',
  'https://cdn.jsdelivr.net/npm/marked@15.0.7/marked.min.js',
  'https://cdn.jsdelivr.net/npm/dompurify@3.2.4/dist/purify.min.js',
  'https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      for (const asset of ASSETS_TO_CACHE) {
        try {
          await cache.add(asset);
        } catch (e) {
          console.warn('Failed to cache:', asset, e);
        }
      }
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames
          .filter((cacheName) => cacheName.startsWith(CACHE_PREFIX) && cacheName !== CACHE_NAME)
          .map((cacheName) => caches.delete(cacheName))
      );
    }).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  // Only cache GET requests
  if (event.request.method !== 'GET') return;

  const url = new URL(event.request.url);

  // Never intercept GitHub API or unrelated third-party requests
  const isSelfOrigin = url.origin === self.location.origin;
  const isAllowedCDN = url.hostname === 'cdn.jsdelivr.net' || url.hostname === 'cdnjs.cloudflare.com';
  if (!isSelfOrigin && !isAllowedCDN) return;

  const isHtmlRequest =
    event.request.mode === 'navigate' ||
    (event.request.headers.get('accept') || '').includes('text/html');

  event.respondWith(
    caches.open(CACHE_NAME).then((cache) => {
      const matchOptions = isHtmlRequest ? { ignoreSearch: true } : undefined;
      return cache.match(event.request, matchOptions).then((cachedResponse) => {
        const fetchPromise = fetch(event.request).then((response) => {
          if (
            response &&
            response.ok &&
            (response.type === 'basic' || response.type === 'cors')
          ) {
            cache.put(event.request, response.clone()).catch(() => {});
          }
          return response;
        });

        if (cachedResponse) {
          event.waitUntil(fetchPromise.catch(() => {}));
          return cachedResponse;
        }

        return fetchPromise.catch((err) => {
          if (isHtmlRequest) {
            return cache.match('./index.html');
          }
          throw err;
        });
      });
    })
  );
});
