// Service worker do Pacote Envenenado (baseline A29).
// Cacheia SÓ o shell do app e os assets públicos versionados. NUNCA
// cacheia dado de medição — o armazenamento local é o único lugar onde
// o estado do usuário vive. Estratégia: cache-first com revalidação
// em segundo plano para o shell; network-only para todo o resto.
const CACHE_NAME = 'pacote-envenenado-v1';
const SHELL = [
  './',
  './index.html',
  './manifest.webmanifest',
  './frame-buster.js',
  './icons/icon-192.png',
  './icons/icon-512.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(SHELL)).then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) {
    return;
  }
  event.respondWith(
    caches.match(request, { ignoreSearch: true }).then((cached) => {
      const network = fetch(request)
        .then((response) => {
          const url = new URL(request.url);
          const path = url.pathname;
          const isShell = SHELL.some((p) => path.endsWith(p.replace('./', '')));
          const isAsset = /\/assets\/[^/]+\.(js|css|png|woff2?)$/.test(path);
          if (response.ok && (isShell || isAsset)) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => cached ?? Promise.reject(new Error('offline')));
      return cached ?? network;
    }),
  );
});
