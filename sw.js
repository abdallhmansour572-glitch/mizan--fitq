const CACHE_NAME = 'mizan-fit-enterprise-v1';
const CORE_ASSETS = [
  './',
  './index.html',
  './styles.css',
  './manifest.json',
  './src/app.js',
  './src/state/store.js',
  './src/data/foods-db.js',
  './src/analytics/body-engine.js',
  './src/features/nutrition.js',
  './src/features/barcode.js',
  './src/features/body-tracker.js',
  './src/features/history-export.js',
  './src/features/cloud-sync.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = request.url;
  if (
    url.includes('openfoodfacts.org') ||
    url.includes('firebaseio.com') ||
    url.includes('firestore.googleapis.com') ||
    url.includes('gstatic.com/firebasejs')
  ) {
    return;
  }

  event.respondWith(
    caches.match(request).then((cached) => {
      if (cached) return cached;
      return fetch(request)
        .then((networkRes) => {
          if (networkRes && networkRes.status === 200 && url.startsWith(self.location.origin)) {
            const clone = networkRes.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, clone));
          }
          return networkRes;
        })
        .catch(() => cached);
    })
  );
});
