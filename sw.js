// Caches only the page shell. The live stream and now-playing API always go to the network.
const CACHE = 'puraanic-shell-v10';
const SHELL = ['./', 'index.html', 'prashna-data.js', 'prashna.js', 'punya.js', 'app.js', 'manifest.json', 'icon.svg', 'icon-192.png', 'icon-512.png', 'art/0.svg', 'art/1.svg', 'art/2.svg', 'art/3.svg', 'art/4.svg', 'art/5.svg', 'art/6.svg', 'art/7.svg'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return; // stream, API: untouched
  if (req.headers.get('range') || req.destination === 'audio' || new URL(req.url).pathname.endsWith('.mp3')) return;
  // network first, fall back to cache (so updates show up immediately)
  e.respondWith(fetch(req).then(r => { const c = r.clone(); caches.open(CACHE).then(x => x.put(req, c)); return r; }).catch(() => caches.match(req)));
});
