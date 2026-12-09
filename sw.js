const CACHE = 'mi-app-v2'; // 1. Cambiamos de v1 a v2
const ARCHIVOS = [
  './',
  './index.html',
  './stilos.css',
  './script.js',
  './icono-192.png',
  './icono-512.png'
];

self.addEventListener('install', (e) => {
  self.skipWaiting(); // Obliga al nuevo SW a instalarse sin esperar
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARCHIVOS)));
});

// 2. Este bloque borra la caché vieja (mi-app-v1)
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))
      );
    }).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  // Evita que el Service Worker interfiera con las peticiones a Firebase
  if (!e.request.url.startsWith(self.location.origin)) return;

  e.respondWith(
    caches.match(e.request).then(r => r || fetch(e.request))
  );
});
