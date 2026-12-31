// The Trading Roadmap: offline support. Raise the number when files other than index.html change.
const CACHE = 'roadmap-v2'
const FILES = ['./', 'manifest.webmanifest', 'fonts/manrope.woff2', 'fonts/american-captain.woff2', 'fonts/brother-signature.woff2', 'img/shantae.webp', 'icons/icon-192.png', 'icons/apple-touch-icon.png']
self.addEventListener('install', (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())))
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('roadmap-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())))
self.addEventListener('fetch', (e) => {
  const { request } = e
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return
  if (request.mode === 'navigate') {
    // Newest page when online, saved copy when offline.
    e.respondWith(fetch(request, { cache: 'no-cache' }).then((res) => {
      if (res.ok) { const copy = res.clone(); e.waitUntil(caches.open(CACHE).then((c) => c.put('./', copy))) }
      return res
    }).catch(() => caches.match('./')))
    return
  }
  e.respondWith(caches.match(request).then((hit) => hit || fetch(request)))
})
