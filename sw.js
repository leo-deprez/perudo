// Jeu hors ligne : tout est gardé dans le téléphone à la première visite.
// Ensuite on répond depuis la mémoire, et on met à jour en arrière-plan s'il y a du réseau.
// Une nouvelle version apparaît donc à l'ouverture suivante.
const CACHE = 'perudo-v1';
const FILES = [
  './',
  'manifest.webmanifest',
  'favicon.svg', 'favicon-32.png', 'apple-touch-icon.png', 'icon-192.png', 'icon-512.png',
  'fonts/rubik-500.woff2', 'fonts/rubik-700.woff2', 'fonts/rubik-800.woff2',
];
const HOME = new URL('./', self.location).href;
const KNOWN = new Set(FILES.map(f => new URL(f, self.location).href));

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE)
    .then(c => c.addAll(FILES.map(f => new Request(f, {cache: 'reload'}))))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('perudo-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const r = e.request, url = new URL(r.url);
  if (r.method !== 'GET' || url.origin !== self.location.origin) return;
  let key = url.origin + url.pathname;
  if (key === HOME + 'index.html') key = HOME;
  if (!KNOWN.has(key)) return;

  const update = fetch(key, {cache: 'no-cache'}).then(async res => {
    if (res.ok) await (await caches.open(CACHE)).put(key, res.clone());
    return res;
  });
  e.waitUntil(update.catch(() => {}));
  e.respondWith(caches.open(CACHE).then(c => c.match(key)).then(hit => hit || update));
});
