const nameOfCache = 'ba-notes-v1';
const start = new URL('./', self.location).href;
self.addEventListener('install', event => event.waitUntil(
  caches.open(nameOfCache).then(cache => cache.add(start)).then(()=>self.skipWaiting())
));
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));
self.addEventListener('fetch', event => {
  if (event.request.mode !== 'navigate') return;
  event.respondWith(fetch(event.request).catch(()=>caches.match(start)));
});