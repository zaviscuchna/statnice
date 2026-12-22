// Offline: stránka se bere ze sítě (do 3 s), jinak z paměti telefonu. Ostatní soubory z paměti.
const V = '7b2e474812', CACHE = 'statnice-' + V, FOTO = 'statnice-foto';
const CORE = ['./', 'data.js?v=' + V, 'oprava.js?v=' + V, 'testy.js?v=' + V, 'graf.js?v=' + V, 'grafy.js?v=' + V, 'podrobne.js?v=' + V, 'vysvetli.js?v=' + V, 'manifest.webmanifest', 'fonts/inter.woff2', 'ikona-192.png', 'ikona-180.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith('statnice-') && k !== CACHE && k !== FOTO).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
async function page(req) {
  const c = await caches.open(CACHE);
  const net = fetch(req).then(res => { if (res.ok) c.put('./', res.clone()); return res; });
  const hit = await c.match('./');
  if (!hit) return net;
  return Promise.race([net.catch(() => hit), new Promise(ok => setTimeout(() => ok(hit), 3000))]);
}
async function asset(req) {
  const hit = await caches.match(req);
  if (hit) return hit;
  const res = await fetch(req);
  if (res.ok) (await caches.open(req.url.includes('/foto/') ? FOTO : CACHE)).put(req, res.clone());
  return res;
}
self.addEventListener('fetch', e => {
  const req = e.request, u = new URL(req.url);
  if (req.method !== 'GET' || u.origin !== location.origin || u.pathname.includes('/api/')) return;
  if (req.mode === 'navigate') e.respondWith(page(req));
  else e.respondWith(asset(req));
});
