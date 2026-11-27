/* EnFoco — Service Worker: caché offline + acciones de notificación */
const CACHE = 'enfoco-v1';
const ASSETS = ['./', './index.html', './manifest.json', './icon-192.png', './icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.match(e.request).then(r => r || fetch(e.request).then(res => {
      const cp = res.clone();
      caches.open(CACHE).then(c => c.put(e.request, cp));
      return res;
    }).catch(() => caches.match('./index.html')))
  );
});

function allClients() {
  return self.clients.matchAll({ type: 'window', includeUncontrolled: true });
}
function appURL(params) {
  return (new URL('index.html', self.registration.scope)).href + params;
}

self.addEventListener('notificationclick', e => {
  const n = e.notification;
  const blockId = (n.data && n.data.blockId) || '';
  n.close();

  if (e.action === 'snooze') {
    e.waitUntil((async () => {
      const cs = await allClients();
      if (cs.length) {
        cs.forEach(c => c.postMessage({ type: 'snooze', blockId }));
        try { await cs[0].focus(); } catch (err) {}
      } else {
        await self.clients.openWindow(appURL('?snooze=' + encodeURIComponent(blockId)));
      }
    })());
  } else {
    // 'start' o clic simple en la notificación
    e.waitUntil((async () => {
      const cs = await allClients();
      if (cs.length) {
        cs.forEach(c => c.postMessage({ type: 'start', blockId }));
        try { await cs[0].focus(); } catch (err) {}
      } else {
        await self.clients.openWindow(appURL('?start=' + encodeURIComponent(blockId)));
      }
    })());
  }
});

self.addEventListener('message', e => {
  if (e.data === 'skipWaiting') self.skipWaiting();
});
