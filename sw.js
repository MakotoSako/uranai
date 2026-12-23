const CACHE_NAME = 'fortune-12-app-v3';

const TAROT_IMAGES = [
  './bh.jpg',
  ...Array.from({ length: 22 }, (_, i) => `./${String(i).padStart(2, '0')}.jpg`),
  ...['w', 'c', 's', 'p'].flatMap(suit =>
    Array.from({ length: 14 }, (_, i) => `./${suit}${String(i + 1).padStart(2, '0')}.jpg`)
  )
];

const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './manifest.json',
  './app-nav.js',
  './icon-192.png',
  './icon-512.png',
  './星読みindex.html',
  './どうぶつ占いindex.html',
  './夢診断index.html',
  './九星気学index.html',
  './姓名判断index.html',
  './手相index.html',
  './帝王index.html',
  './ゲッターズindex.html',
  './六星占術index.html',
  './四柱推命index.html',
  './タロットindex.html',
  './おみくじindex.html',
  ...TAROT_IMAGES
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS_TO_CACHE))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});