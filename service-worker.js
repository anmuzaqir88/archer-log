const CACHE_NAME = 'archer-log-shell-v10';
const APP_SHELL = [
  './', './index.html', './manifest.webmanifest',
  './icons/icon-192.png', './icons/icon-512.png',
  './icons/icon-512-maskable.png', './icons/apple-touch-icon.png'
];
const FIREBASE_PREFIX = 'https://www.gstatic.com/firebasejs/13.4.0/';
const FIREBASE_ENTRYPOINTS = [
  FIREBASE_PREFIX + 'firebase-app.js',
  FIREBASE_PREFIX + 'firebase-auth.js',
  FIREBASE_PREFIX + 'firebase-firestore.js'
];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll(APP_SHELL);
    // Cache SDK entry points while online. The fetch handler also caches any
    // additional Firebase modules requested by these entry points.
    await Promise.allSettled(FIREBASE_ENTRYPOINTS.map(async url => {
      try {
        const response = await fetch(url, { mode: 'cors', cache: 'reload' });
        if (response.ok) await cache.put(url, response.clone());
      } catch (error) {
        console.warn('Firebase module was not precached:', url, error);
      }
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith('archer-log-shell-') && key !== CACHE_NAME).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const requestUrl = new URL(event.request.url);
  const isFirebaseModule = requestUrl.origin === 'https://www.gstatic.com' && requestUrl.pathname.startsWith('/firebasejs/13.4.0/');
  const isSameOrigin = requestUrl.origin === self.location.origin;
  if (!isSameOrigin && !isFirebaseModule) return;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(event.request, { ignoreSearch: true });
    if (cached) return cached;
    try {
      const response = await fetch(event.request);
      if (response && response.ok) {
        try { await cache.put(event.request, response.clone()); } catch (cacheError) { console.warn('Cache write skipped:', cacheError); }
      }
      return response;
    } catch (error) {
      if (event.request.mode === 'navigate') return (await cache.match('./index.html')) || Response.error();
      return Response.error();
    }
  })());
});
