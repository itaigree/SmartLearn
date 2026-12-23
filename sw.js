// Keep in sync with the version shown in the header of index.html
const CACHE_NAME = 'smartlearn-cache-v78';
// The Hebrew and Latin fonts are cached on install, so lessons read offline keep their type from the first launch.
// The Latin Extended files are cached the first time a page needs them, by the same-origin handler below.
const fontsToCache = ['assistant', 'rubik', 'suez-one'].flatMap(f => [`./fonts/${f}-hebrew.woff2`, `./fonts/${f}-latin.woff2`]);
const urlsToCache = ['./', './index.html', './manifest.json', './icon-trail-192.png', './icon-trail-512.png', './icon-trail-badge.png', ...fontsToCache];

self.addEventListener('install', event => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(urlsToCache))
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          // Cache storage is shared by every app on itaigree.github.io, so only delete our own old caches
          if (cacheName.startsWith('smartlearn-cache-') && cacheName !== CACHE_NAME) return caches.delete(cacheName);
        })
      );
    }).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);

  // Let API calls (e.g. Gemini) and anything else from other origins go straight to the network
  if (url.origin !== self.location.origin) return;
  event.respondWith(
    fetch(event.request)
      .then(response => {
        if (response && response.status === 200 && response.type === 'basic') {
            const responseToCache = response.clone();
            caches.open(CACHE_NAME).then(cache => cache.put(event.request, responseToCache));
        }
        return response;
      })
      // Offline, a link into the app (a reminder's or a notification's ?open=...) gets the page itself, which reads the link
      .catch(() => caches.match(event.request).then(cached => cached
        || (event.request.mode === 'navigate' ? caches.match('./') : undefined) || Response.error()))
  );
});

// Clicking a "ready" notification brings the app to the front and opens the syllabus / lesson
self.addEventListener('notificationclick', event => {
  event.notification.close();
  const open = (event.notification.data && event.notification.data.open) || '';
  event.waitUntil((async () => {
    const windows = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    const client = windows.find(c => c.url.startsWith(self.registration.scope));
    if (client) {
      await client.focus();
      client.postMessage({ type: 'notification-click', open });
    } else {
      await self.clients.openWindow(self.registration.scope + (open ? '?open=' + encodeURIComponent(open) : ''));
    }
  })());
});
