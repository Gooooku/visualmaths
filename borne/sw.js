const CACHE = 'borne-matu-v2';
const FILES = ['./', './index.html', './manifest.webmanifest', './icon-180.png', './icon-192.png', './icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('borne-matu-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => { const r = e.request; if (r.method !== 'GET') return;
  if (r.mode === 'navigate'){ e.respondWith(caches.match('./index.html').then(c => c || fetch(r))); return; }
  e.respondWith(caches.match(r, {ignoreSearch:true}).then(c => c || fetch(r))); });
