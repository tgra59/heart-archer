const CACHE = 'heart-archer-my09iywm'
const FILES = ['./', 'game.js?v=my09iywm', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png']
addEventListener('install', (e) => {
  skipWaiting()
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))))
})
addEventListener('activate', (e) => e.waitUntil(caches.keys()
  .then((keys) => Promise.all(keys.filter((k) => k.startsWith('heart-archer-') && k !== CACHE).map((k) => caches.delete(k))))
  .then(() => clients.claim())))
addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return
  if (e.request.mode === 'navigate') e.respondWith(fetch(e.request, { cache: 'no-cache' }).catch(() => caches.match('./')))
  else e.respondWith(caches.match(e.request).then((hit) => hit || fetch(e.request)))
})
