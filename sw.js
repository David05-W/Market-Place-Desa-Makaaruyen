// Service Worker — Marketplace BUMDesa Makaaruyen
const CACHE_NAME = 'bumdesa-makaaruyen-v1';
const urlsToCache = [
  '/Market-Place-Desa-Makaaruyen/',
  '/Market-Place-Desa-Makaaruyen/index.html',
  '/Market-Place-Desa-Makaaruyen/manifest.json',
  '/Market-Place-Desa-Makaaruyen/logo192.png',
  '/Market-Place-Desa-Makaaruyen/logo512.png',
];

// Install: simpan file penting ke cache
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return cache.addAll(urlsToCache).catch(() => {});
    })
  );
  self.skipWaiting();
});

// Activate: hapus cache lama
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

// Fetch: pakai cache kalau ada, kalau tidak fetch dari network
self.addEventListener('fetch', event => {
  // Jangan cache request ke Firebase
  if (event.request.url.includes('firebasedatabase') ||
      event.request.url.includes('googleapis') ||
      event.request.url.includes('firebaseio')) {
    return;
  }
  event.respondWith(
    caches.match(event.request).then(response => {
      if (response) return response;
      return fetch(event.request).then(networkResponse => {
        if (!networkResponse || networkResponse.status !== 200) return networkResponse;
        const responseClone = networkResponse.clone();
        caches.open(CACHE_NAME).then(cache => cache.put(event.request, responseClone));
        return networkResponse;
      }).catch(() => caches.match('/Market-Place-Desa-Makaaruyen/index.html'));
    })
  );
});
