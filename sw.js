/* Hors ligne pour la version en ligne : la page est gardée sur l'appareil.
   Réseau d'abord (3 s au plus), copie gardée sinon. de5ba5b4d4f0 change à chaque build. */
const CACHE = 'boucles-de5ba5b4d4f0', FONTS = 'boucles-fonts';
const SHELL = ['./', 'manifest.webmanifest', 'icon-192.png'];
self.addEventListener('install', e => e.waitUntil(
  caches.open(CACHE).then(c => c.addAll(SHELL.map(u => new Request(u, {cache: 'reload'})))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('boucles-') && k !== CACHE && k !== FONTS).map(k => caches.delete(k)))).then(() => self.clients.claim())));
const fresh = async (e, req) => {
  const c = await caches.open(CACHE), kept = await c.match('./');
  const net = fetch(req).then(r => { if (r.ok) c.put('./', r.clone()); return r; });
  e.waitUntil(net.catch(() => {}));                 // finit la mise à jour même si la copie a déjà été servie
  if (!kept) return net;
  const late = new Promise(r => setTimeout(r, 3000, kept));
  return Promise.race([net.then(r => r.ok ? r : kept, () => kept), late]);
};
self.addEventListener('fetch', e => {
  const q = e.request, u = new URL(q.url);
  if (q.method !== 'GET') return;
  if (q.mode === 'navigate' && (u.pathname.endsWith('/') || u.pathname.endsWith('/index.html'))) { e.respondWith(fresh(e, q)); return; }
  if (u.hostname === 'fonts.googleapis.com' || u.hostname === 'fonts.gstatic.com') {
    e.respondWith(caches.open(FONTS).then(async c => (await c.match(q)) || fetch(q).then(r => { c.put(q, r.clone()); return r; }))); return;
  }
  if (u.pathname.includes('/film/')) return;        // le film : lu directement en ligne, par morceaux, jamais gardé
  if (u.origin === location.origin) e.respondWith(caches.match(q).then(r => r || fetch(q)));
});
