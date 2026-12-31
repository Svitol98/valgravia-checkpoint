const CACHE_NAME = 'valgravia-checkpoint-v80';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icons/icon.svg',
  './icons/apple-touch-icon.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './css/style.css',
  './js/i18n.js',
  './js/dialogues_pack.js',
  './js/events_pack.js',
  './js/supervisor_pack.js',
  './js/stories_1.js',
  './js/stories_2.js',
  './js/stories_3.js',
  './js/stories_4.js',
  './js/stories_5.js',
  './js/life_stories.js',
  './js/audio.js',
  './js/lore.js',
  './js/rules.js',
  './js/portrait.js',
  './js/generator.js',
  './js/story.js',
  './js/overview.js',
  './js/storage.js',
  './js/desk.js',
  './js/ui.js',
  './js/world_map.js',
  './js/home_scenes.js',
  './js/main.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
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
  const req = event.request.method === 'GET'
    ? new Request(event.request, { cache: 'no-cache' })
    : event.request;
  event.respondWith(
    fetch(req)
      .then((response) => {
        if (response && response.status === 200 && event.request.method === 'GET') {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return response;
      })
      .catch(() => caches.match(event.request))
  );
});
