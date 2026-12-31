'use strict';
/* Último Voo: guarda o jogo no aparelho depois da primeira abertura,
   para abrir rápido pelo ícone e funcionar sem internet.
   A página em si busca a versão nova primeiro (network-first) e só usa
   a guardada se estiver sem rede; o resto vem do cache. */
var CACHE = 'ultimo-voo-v1';
var ASSETS = [
  './',
  'index.html',
  'assets/three.min.js',
  'manifest.webmanifest',
  'icon.svg'
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE)
      .then(function (cache) { return cache.addAll(ASSETS); })
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys()
      .then(function (keys) {
        return Promise.all(keys.map(function (key) {
          return key === CACHE ? null : caches.delete(key);
        }));
      })
      .then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (event) {
  var request = event.request;
  if (request.method !== 'GET') return;
  var url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === 'navigate') {
    /* página: versão nova primeiro; sem rede, a guardada */
    event.respondWith(
      fetch(request)
        .then(function (response) {
          var copy = response.clone();
          caches.open(CACHE).then(function (cache) {
            cache.put('index.html', copy);
          });
          return response;
        })
        .catch(function () {
          return caches.match('index.html', { ignoreSearch: true });
        })
    );
    return;
  }

  /* arquivos do jogo: cache primeiro, rede só se faltar */
  event.respondWith(
    caches.match(request, { ignoreSearch: true }).then(function (cached) {
      if (cached) return cached;
      return fetch(request).then(function (response) {
        if (response && response.ok) {
          var copy = response.clone();
          caches.open(CACHE).then(function (cache) {
            cache.put(request, copy);
          });
        }
        return response;
      });
    })
  );
});
