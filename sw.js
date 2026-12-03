/* Offline-Cache: App funktioniert nach dem ersten Besuch auch ohne Internet.
   Alle Signalbilder werden beim Installieren mitgeladen. */
const CACHE = 'cartheory-v6';
self.window = self;
importScripts('js/signdata.js');
const IMAGES = [...new Set((self.SIGNDATA || []).map((s) => 'img/signs/' + s.img))];
const FILES = [
  './', 'index.html', 'css/style.css', 'manifest.webmanifest', 'icons/icon.svg', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png', 'fonts/inter.woff2',
  'js/signdata.js', 'js/signs.js', 'js/diagrams.js', 'js/lessons.js', 'js/questions.js', 'js/cases.js', 'js/icons.js', 'js/app.js'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.concat(IMAGES))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  // Signalbilder ändern sich nicht: zuerst aus dem Cache
  if (url.pathname.includes('/img/signs/')) {
    e.respondWith(caches.match(e.request).then((r) => r || fetch(e.request).then((res) => {
      const copy = res.clone();
      caches.open(CACHE).then((c) => c.put(e.request, copy));
      return res;
    })));
    return;
  }
  // Sonst Netzwerk zuerst (damit Updates ankommen), bei fehlendem Netz aus dem Cache
  e.respondWith(
    fetch(e.request)
      .then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(e.request, copy));
        return res;
      })
      .catch(() => caches.match(e.request).then((r) => r || caches.match('index.html')))
  );
});
