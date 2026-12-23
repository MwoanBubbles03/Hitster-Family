// Familie Hitster – zorgt dat de app te installeren is en snel opent (altijd eerst de nieuwste versie)
const C = 'familiehitster-v2';
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  // pagina zelf altijd vers ophalen (niet uit de browsercache van GitHub), anders blijft een telefoon op een oude versie
  const req = e.request.mode === 'navigate' || u.pathname.endsWith('.html') || u.pathname.endsWith('/') ? new Request(e.request.url, { cache:'no-cache', credentials:'same-origin' }) : e.request;
  e.respondWith(fetch(req).then(r => { const cp = r.clone(); caches.open(C).then(c => c.put(e.request, cp)); return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true })));
});
