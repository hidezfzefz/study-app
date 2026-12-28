/* Study Calm service worker.
   Change CACHE_VERSION if you change the list of saved files or want to clear old copies. */
const CACHE_VERSION = 'study-calm-v7';
const CORE_FILES = [
  './',
  './index.html',
  './styles.css',
  './lessons.js',
  './app.js',
  './manifest.webmanifest',
  './icons/favicon.svg',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_VERSION)
      .then((cache) => cache.addAll(CORE_FILES))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE_VERSION).map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Use the network first, so changes show up when online.
  // If the network is not there, use the copy saved in the cache.
  event.respondWith((async () => {
    try {
      const response = await fetch(request);
      if (response && response.ok) {
        const copy = response.clone();
        caches.open(CACHE_VERSION).then((cache) => cache.put(request, copy)).catch(() => {});
      }
      return response;
    } catch (error) {
      if (request.mode === 'navigate') {
        const page = (await caches.match('./index.html')) || (await caches.match('./'));
        if (page) return page;
      }
      const cached = await caches.match(request, { ignoreSearch: true });
      return cached || Response.error();
    }
  })());
});
