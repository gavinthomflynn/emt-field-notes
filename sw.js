/* Keeps the app working offline.
   Pages, notes and questions are saved when the app is first opened, and refreshed from the network on every visit.
   Pictures are saved as they are viewed. The installed app asks for all of them at once. */
importScripts('content/units.js', 'content/images.js');
const CACHE = 'emt-field-notes';
const SHELL = ['./', 'index.html', 'styles.css', 'app.js', 'manifest.webmanifest', 'icons/icon.svg', 'icons/icon-192.png', 'icons/icon-512.png',
  'fonts/atkinson-next.woff2', 'fonts/atkinson-next-ext.woff2', 'fonts/atkinson-next-italic.woff2', 'fonts/fraunces.woff2',
  'content/units.js', 'content/images.js', 'content/plan.js', 'content/drugs.js'];
const UNIT_FILES = UNITS.flatMap(u => [u.notes && `content/notes/${u.id}.js`, u.q && `content/questions/${u.id}.js`].filter(Boolean));
const PICTURES = Object.keys(SIZES).map(n => `images/${n}.jpg`);

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => c.addAll([...SHELL, ...UNIT_FILES].map(u => new Request(u, { cache: 'no-cache' })))));
});
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

async function fresh(req, cache) {
  const res = await fetch(req, { cache: 'no-cache' });
  if (res.ok) await cache.put(req, res.clone());
  return res;
}
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin || !url.href.startsWith(self.registration.scope)) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE), page = e.request.mode === 'navigate';
    if (/\.(jpg|png|woff2)$/.test(url.pathname)) {
      const had = await cache.match(e.request);
      const next = fresh(e.request, cache);
      if (!had) return next;
      e.waitUntil(next.catch(() => {}));
      return had;
    }
    try { return page ? await fetch(e.request) : await fresh(e.request, cache); }
    catch (err) {
      const had = await cache.match(e.request, { ignoreSearch: true }) || (page && await cache.match('index.html'));
      if (had) return had;
      throw err;
    }
  })());
});

self.addEventListener('message', e => {
  if (e.data !== 'save pictures') return;
  e.waitUntil((async () => {
    const cache = await caches.open(CACHE), have = new Set((await cache.keys()).map(r => r.url));
    const todo = PICTURES.filter(p => !have.has(new URL(p, self.registration.scope).href));
    /* a few at a time, so the page being read stays quick */
    while (todo.length) await Promise.all(todo.splice(0, 4).map(p => cache.add(p).catch(() => {})));
  })());
});
