const CACHE = 'v1-zyncx';
const archivos = ['/', '/index.html', '/manifest.json'];

self.addEventListener('install', ev => {
  ev.waitUntil(
    caches.open(CACHE).then(c => c.addAll(archivos))
  );
  self.skipWaiting();
});

self.addEventListener('activate', ev => {
  ev.waitUntil(
    caches.keys().then(ks => Promise.all(
      ks.filter(k => k !== CACHE).map(k => caches.delete(k))
    ))
  );
});

self.addEventListener('fetch', ev => {
  // no cachear unsplash ni las cosas de google analytics
  if (ev.request.url.includes('unsplash') || ev.request.url.includes('google')) return;
  
  ev.respondWith(
    caches.match(ev.request).then(res => res || fetch(ev.request))
  );
});