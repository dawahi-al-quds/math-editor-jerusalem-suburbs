/* خطّاط الرياضيات — عامل خدمة بصيغة قديمة (ES5) كي لا ينكسر على أي محرك.
   الشبكة أولاً: المعلم يأخذ أحدث نسخة دائماً، والكاش بديل دون اتصال فقط.
   كل ملف يُخزَّن وحده: غياب ملف واحد لا يُسقط التثبيت كله. */
var C = 'math-writer-v32';
var CORE = ['./', 'index.html', 'commands.html', 'word-addin.html',
  'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'en.js', 'pro.js'];

self.addEventListener('install', function (e) {
  e.waitUntil(
    caches.open(C).then(function (c) {
      return Promise.all(CORE.map(function (u) {
        return c.add(u).catch(function () { /* ملف غائب لا يمنع الباقي */ });
      }));
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) {
        return k === C ? null : caches.delete(k);
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request, { cache: 'no-store' }).then(function (r) {
      var copy = r.clone();
      caches.open(C).then(function (c) { c.put(e.request, copy); });
      return r;
    }).catch(function () { return caches.match(e.request); })
  );
});
