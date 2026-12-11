/* Bloom House: lets the app open even without internet (pages from the network first, pictures from the cache first) */
const CACHE = 'bloom-house-v2';
const CORE = ['index.html', 'mobile.html', 'sito.html', 'menu-dati.js', 'sito.js', 'sito.css', 'manifest.webmanifest',
  'images/app/icon-192.png', 'images/app/icon-512.png', 'images/app/apple-touch-icon.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const req = e.request; if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const isPage = req.mode === 'navigate' || /\.(html|js|css|webmanifest)$/.test(url.pathname);
  if (isPage) {
    e.respondWith(fetch(req).then(r => { if (r.ok && url.origin === location.origin) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(req, copy)); } return r; })
      .catch(() => caches.match(req).then(r => r || caches.match('mobile.html'))));
  } else {
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => { if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(req, copy)); } return r; })));
  }
});
