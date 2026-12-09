// Offline cache. Bump CACHE when you change any file so installed apps pick up the update.
const CACHE = 'pai-jai-v35';
const SHELL = ['./', 'index.html', 'manifest.webmanifest', 'vendor/three.min.js', 'images/moonlit-lake.jpg',
  'audio/breathe.mp3', 'audio/senses.mp3', 'audio/float.mp3', 'audio/scan.mp3', 'audio/good.mp3', 'audio/sleep.mp3',
  'audio/en-breathe.mp3', 'audio/en-senses.mp3', 'audio/en-float.mp3', 'audio/en-scan.mp3', 'audio/en-good.mp3', 'audio/en-sleep.mp3',
  'audio/nature-rain.mp3', 'audio/nature-waves.mp3', 'audio/nature-wind.mp3', 'audio/nature-fire.mp3', 'audio/nature-stream.mp3', 'audio/nature-forest.mp3', 'audio/nature-night.mp3',
  'audio/noise-white.mp3', 'audio/noise-pink.mp3', 'audio/noise-brown.mp3',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/apple-touch-icon.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (u.origin === location.origin) {
    if (r.mode === 'navigate') {   // network first so updates arrive, cached page when offline
      e.respondWith(fetch(r).then((res) => { const cp = res.clone(); caches.open(CACHE).then((c) => c.put('index.html', cp)); return res; })
        .catch(() => caches.match('index.html')));
      return;
    }
    e.respondWith(caches.match(r).then((m) => m || fetch(r).then((res) => { const cp = res.clone(); caches.open(CACHE).then((c) => c.put(r, cp)); return res; })));
  } else if (u.hostname === 'fonts.googleapis.com' || u.hostname === 'fonts.gstatic.com') {   // fonts: cache, refresh in background
    e.respondWith(caches.open(CACHE).then((c) => c.match(r).then((m) => {
      const net = fetch(r).then((res) => { c.put(r, res.clone()); return res; }).catch(() => m);
      return m || net;
    })));
  }
});
