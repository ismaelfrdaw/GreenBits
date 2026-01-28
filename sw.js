const CACHE_NAME = 'greenbits-v20';
const ASSETS = [
  'index.html',
  'manifest.json',
  'img/pwa-logo.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
});

// Estrategia: Network-First (Intenta red, si falla usa caché)
// Ideal para desarrollo y asegurar que los cambios se vean rápido.
self.addEventListener('fetch', (event) => {
  event.respondWith(
    fetch(event.request).catch(() => {
      return caches.match(event.request);
    })
  );
});

// Limpieza de cachés antiguas cuando se actualiza el SW
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.filter((name) => name !== CACHE_NAME)
          .map((name) => caches.delete(name))
      );
    })
  );
});
