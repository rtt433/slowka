/* sw.js — makes the app work offline. Bump VERSION whenever you change any file,
   so phones pick up the new version. Wiktionary lookups are never cached here. */
const VERSION = 'slowka-v2.2.0';
const FILES = [
  './', 'index.html', 'manifest.webmanifest', 'css/app.css',
  'js/util.js', 'js/check.js', 'js/srs.js', 'js/grammar.js', 'js/explain.js', 'js/store.js', 'js/wiktionary.js',
  'js/speech.js', 'js/packs.js', 'js/packs-more.js', 'js/packs-tutor.js', 'js/packs-predicative.js', 'js/sentences-extra.js', 'js/aspect-pairs.js', 'js/confusables.js', 'js/grammar-lessons.js', 'js/grammar-view.js', 'js/exercises.js', 'js/ai.js', 'js/views.js', 'js/study.js', 'js/weak.js', 'js/wordinfo.js', 'js/sentencecheck.js', 'js/sync.js', 'js/app.js',
  'icons/icon.svg', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return; // Wiktionary etc. go straight to the network
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then(hit => hit || fetch(e.request).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(e.request, copy)); }
      return res;
    }).catch(() => caches.match('index.html')))
  );
});
