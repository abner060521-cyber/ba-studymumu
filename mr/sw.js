const cacheName = 'mr-study-v1'
const start = new URL('./', self.location).href
self.addEventListener('install', event => {
  event.waitUntil(caches.open(cacheName).then(cache => cache.add(start)).then(() => self.skipWaiting()))
})
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()))
self.addEventListener('fetch', event => {
  if (event.request.mode !== 'navigate') return
  const url = new URL(event.request.url)
  if (![start, start + 'index.html'].includes(url.origin + url.pathname)) return
  event.respondWith((async () => {
    const cache = await caches.open(cacheName)
    try {
      const response = await fetch(event.request)
      if (response.ok) await cache.put(start, response.clone()).catch(() => {})
      return response
    } catch {
      return (await cache.match(start)) || Response.error()
    }
  })())
})
