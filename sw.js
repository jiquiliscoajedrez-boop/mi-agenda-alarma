const CACHE_NAME = 'agenda-alarma-v1';
const ASSETS = [
  '/mi-agenda-alarma/',
  '/mi-agenda-alarma/index.html',
  '/mi-agenda-alarma/manifest.json'
];

// Instalar y guardar en caché para que funcione sin internet
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(res => res || fetch(event.request))
  );
});

// Escuchar notificaciones Push en segundo plano (listo para Firebase)
self.addEventListener('push', event => {
  const data = event.data ? event.data.json() : { title: '🚨 Alarma', body: 'Tienes una tarea pendiente' };
  event.waitUntil(
    self.registration.showNotification(data.title, {
      body: data.body,
      icon: 'https://cdn-icons-png.flaticon.com/512/2693/2693507.png',
      vibrate: [500, 200, 500, 200, 500],
      requireInteraction: true,
      tag: 'alarma-urgente'
    })
  );
});

// Al tocar la notificación, abrir la app
self.addEventListener('notificationclick', event => {
  event.notification.close();
  event.waitUntil(
    clients.openWindow('/mi-agenda-alarma/')
  );
});