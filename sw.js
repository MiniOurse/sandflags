// Le jeu reste jouable hors ligne. À chaque nouvelle version, l'ancien cache est supprimé.
const V = 'sf-my4uhl2j', FILES = ['./', 'style.css?v=my4uhl2j', 'game.js?v=my4uhl2j', 'atlas.webp?v=my4uhl2j', 'anton.woff2', 'faux.webp', 'manifest.webmanifest', 'icon-192.png', 'apple-touch-icon.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('sf-') && x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url); if (r.method !== 'GET' || u.origin !== location.origin) return;
  if (r.mode === 'navigate' && !u.pathname.endsWith('about.html')) {   // page : réseau d'abord (4 s max), sinon la copie gardée
    e.respondWith((async () => { const c = await caches.open(V); try { const n = await fetch(r, { cache: 'no-cache', signal: AbortSignal.timeout(4000) }); if (n.ok) return n; } catch (x) { } return (await c.match('./')) || Response.error(); })()); return;
  }
  e.respondWith(caches.match(r).then(m => m || fetch(r)));
});
