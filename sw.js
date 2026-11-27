/* Ebb service worker: keeps the app on the device so it opens without a
   connection after the first visit. */
var SHELL = 'ebb-shell-v7';
var SHELL_FILES = ['./', 'index.html', 'manifest.webmanifest', 'nudges.ics', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png'];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(SHELL).then(function (c) { return c.addAll(SHELL_FILES); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k.indexOf('ebb-') === 0 && k !== SHELL; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
// Network first, so a new version shows up on the next open; the stored copy is the fallback when offline.
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request).then(function (res) {
      if (res.ok && new URL(e.request.url).origin === location.origin) { var copy = res.clone(); caches.open(SHELL).then(function (c) { c.put(e.request, copy); }); }
      return res;
    }).catch(function () { return caches.match(e.request).then(function (hit) { return hit || caches.match('index.html'); }); })
  );
});
