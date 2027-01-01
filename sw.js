const CACHE_NAME = 'shiftcoffee-pos-v5';
const MENU_IMAGES = [
  'americano.jpg',
  'butterscotch-coffee.jpg',
  'cappuccino.jpg',
  'caramel-latte.jpg',
  'choco-lava-cincau.jpg',
  'chocolate-cheese.jpg',
  'chocolate-milkshake.jpg',
  'cookies-cream.jpg',
  'kopi-gula-aren.jpg',
  'kopi-latte.jpg',
  'kopi-susu.jpg',
  'matcha.jpg',
  'palm-sugar-matcha.jpg',
  'strawberry-cheese.jpg',
  'strawberry-matcha.jpg',
  'strawberry-milkshake.jpg',
  'strawberry-yakult.jpg',
  'strawberrycano.jpg',
  'vanilla-latte.jpg'
];
const APP_FILES = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icon.svg',
  ...MENU_IMAGES.map((image) => `./assets/menu/${image}`)
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(APP_FILES.map((file) => (
        new Request(new URL(file, self.registration.scope), { cache: 'reload' })
      ))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys
        .filter((key) => key.startsWith('shiftcoffee-pos-') && key !== CACHE_NAME)
        .map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET' || new URL(event.request.url).origin !== self.location.origin) return;

  const requestUrl = new URL(event.request.url);
  if (event.request.mode === 'navigate' || requestUrl.pathname.endsWith('/index.html')) {
    event.respondWith(
      fetch(event.request, { cache: 'no-store' })
        .then((response) => {
          if (response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          }
          return response;
        })
        .catch(() => caches.match(event.request).then((cached) => (
          cached || caches.match(new URL('./index.html', self.registration.scope).href)
        )))
    );
    return;
  }

  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((response) => {
        if (response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return response;
      });
    })
  );
});
