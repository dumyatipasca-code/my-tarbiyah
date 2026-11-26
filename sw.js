/* MY TARBIYAH — service worker
 * Menyimpan "kulit" aplikasi (halaman pembuka, ikon) agar cepat dibuka.
 * Isi aplikasi (Google Apps Script) selalu diambil langsung dari internet.
 * Naikkan nomor VERSI setiap kali file PWA diubah.
 */
var VERSI = 'mytarbiyah-v5';
var FILES = ['./', './index.html', './manifest.webmanifest', './icons/logo.png', './icons/icon-192.png', './icons/icon-512.png',
  './icons/favicon.png', './icons/apple-touch-icon.png'];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(VERSI).then(function (c) { return c.addAll(FILES); }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== VERSI; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // Apps Script & Google tidak disimpan
  // halaman: utamakan internet (agar perubahan cepat sampai), cadangan dari cache
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).then(function (res) {
      var copy = res.clone(); caches.open(VERSI).then(function (c) { c.put('./index.html', copy); });
      return res;
    }).catch(function () { return caches.match('./index.html'); }));
    return;
  }
  // ikon & berkas lain: dari cache dulu
  e.respondWith(caches.match(req).then(function (hit) { return hit || fetch(req); }));
});
