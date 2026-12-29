// Keeps the app opening without a signal. Expenses are never stored here.
const NAME = 'expenses-v1', SHELL = ['./', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(NAME).then(c => c.addAll(SHELL))); });
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url); if (r.method !== 'GET' || !u.protocol.startsWith('http')) return;
  const put = res => { if (res.ok) { const copy = res.clone(); e.waitUntil(caches.open(NAME).then(c => c.put(r.mode === 'navigate' ? './' : r, copy))); } return res; };
  if (u.origin === location.origin) e.respondWith(fetch(r).then(put).catch(() => caches.match(r.mode === 'navigate' ? './' : r)));   // newest version first
  else e.respondWith(caches.match(r).then(hit => hit || fetch(r).then(put)));   // fonts and receipt reader: saved copy first
});
