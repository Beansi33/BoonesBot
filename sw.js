/* De Glimlachfabriek — service worker (PWA-basis)
   Strategie: pagina's eerst netwerk (altijd verse Dagelijkse Hoop),
   statische bestanden eerst cache. Offline: toon offline.html. */
const CACHE = 'glimlachfabriek-v4';
const CORE = [
  './',
  'index.html',
  'dagelijkse-hoop.html',
  'blog.html',
  'ai-samenleving.html',
  'nieuws.html',
  'game.html',
  'comedy.html',
  'steun-ons.html',
  'contact.html',
  'offline.html',
  'privacybeleid.html',
  'remix.html',
  'remix-rules.html',
  'remix-submit.html',
  'vzw-gids.html',
  'posts/post-1.html',
  'posts/post-2.html',
  'posts/post-3.html',
  'css/styles.css',
  'css/game.css',
  'js/main.js',
  'js/game.js',
  'manifest.json',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/icon-192.svg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(CORE)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return; // externe links/formulieren ongemoeid
  if (url.pathname.endsWith('/_data/daily.json')) return; // Dagelijkse Hoop altijd vers van het netwerk

  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((cache) => cache.put(request, copy));
          }
          return res;
        })
        .catch(() => caches.match(request).then((hit) => hit || caches.match('offline.html')))
    );
    return;
  }

  event.respondWith(
    caches.match(request).then((hit) => {
      const network = fetch(request)
        .then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((cache) => cache.put(request, copy));
          }
          return res;
        })
        .catch(() => hit);
      return hit || network;
    })
  );
});
