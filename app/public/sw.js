const CACHE_NAME = 'transmaroc-v2';
const urlsToCache = [
  '/',
  '/index.html',
  '/hero-v2.jpg',
  '/step-v2-1.jpg',
  '/step-v2-2.jpg',
  '/step-v2-3.jpg',
  '/step-v2-4.jpg',
  '/icon-192.png',
  '/icon-512.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(urlsToCache))
  );
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request)
      .then((response) => response || fetch(event.request))
  );
});