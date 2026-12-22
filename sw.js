// Keeps the app usable offline. Online, the page itself is always fetched fresh.
const NAME = 'inkleaf-1';
const FILES = ['./', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'lib/jspdf.umd.min.js', 'lib/pdf.min.js', 'lib/pdf.worker.min.js'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(NAME).then(c => c.addAll(FILES))); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('inkleaf-') && k !== NAME).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const q = e.request, u = new URL(q.url);
  if (q.method !== 'GET' || !(u.origin === location.origin || /^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))) return;
  const net = () => fetch(q).then(r => { if (r.ok || r.type === 'opaque') { const k = r.clone(); caches.open(NAME).then(c => c.put(q, k)); } return r; });
  e.respondWith(q.mode === 'navigate'
    ? net().catch(() => caches.match(q, { ignoreSearch: true }).then(r => r || caches.match('./')))
    : caches.match(q).then(r => r || net()));
});
