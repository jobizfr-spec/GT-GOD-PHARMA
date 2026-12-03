// Changez le numéro de version à chaque mise à jour de l'application
importScripts('config.js');
const C = 'gt-god-pharma-v5';
const A = ['./', 'index.html', 'config.js', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'images/slide-pharmacie.jpg', 'images/slide-medicaments.jpg', 'images/slide-sante.jpg', 'images/slide-qevrion-securite.jpg', 'images/slide-qevrion-dev.jpg'];
const EXT = [CFG.logo, CFG.icon192, CFG.icon512].filter(u => /^https?:/.test(u || ''));

self.addEventListener('install', e => e.waitUntil(
  caches.open(C).then(async c => {
    await Promise.all(A.map(u => c.add(u).catch(() => {})));
    await Promise.all(EXT.map(u => fetch(u, { mode: 'no-cors' }).then(r => c.put(u, r)).catch(() => {})));
  }).then(() => self.skipWaiting())
));

self.addEventListener('activate', e => e.waitUntil(
  caches.keys()
    .then(k => Promise.all(k.filter(x => x !== C).map(x => caches.delete(x))))
    .then(() => self.clients.claim())
));

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request).then(n => {
      const copy = n.clone();
      caches.open(C).then(c => c.put(e.request, copy));
      return n;
    }).catch(() => caches.match(e.request).then(r => r || caches.match('index.html')))
  );
});
