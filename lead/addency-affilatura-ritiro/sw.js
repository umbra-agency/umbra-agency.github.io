/* Affilatura · service worker dell'anteprima.
   Tiene in memoria i file dell'app, così si apre anche senza rete.
   Pagina: prima la rete (versione sempre fresca), poi la copia salvata.
   Tutto il resto: subito la copia salvata, e in sottofondo la si aggiorna. */
var C = 'affilatura-v1';
var FILES = [
  './', './index.html', './manifest.webmanifest',
  './icon-192.png', './icon-512.png', './icon-maskable-512.png', './icon-180.png',
  '../lib/u2.css', '../lib/u2.js', '../lib/qrcode.js',
  '../lib/fonts/barlow-400-normal.woff2', '../lib/fonts/barlow-500-normal.woff2',
  '../lib/fonts/barlow-600-normal.woff2', '../lib/fonts/barlow-condensed-700-normal.woff2'
];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(C).then(function (c) { return c.addAll(FILES); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k.indexOf('affilatura-') === 0 && k !== C; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  var r = e.request;
  if (r.method !== 'GET') return;
  var u = new URL(r.url);
  if (u.origin !== self.location.origin) return;
  if (r.mode === 'navigate') {
    e.respondWith(fetch(r).then(function (res) {
      if (res && res.ok) { var cp = res.clone(); caches.open(C).then(function (c) { c.put('./index.html', cp); }); }
      return res;
    }).catch(function () { return caches.match('./index.html'); }));
    return;
  }
  e.respondWith(caches.match(r, { ignoreSearch: true }).then(function (hit) {
    var net = fetch(r).then(function (res) {
      if (res && res.ok) { var cp = res.clone(); caches.open(C).then(function (c) { c.put(r, cp); }); }
      return res;
    }).catch(function () { return hit; });
    return hit || net;
  }));
});
