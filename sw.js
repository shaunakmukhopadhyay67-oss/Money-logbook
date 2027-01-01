// Saves a copy of the app on the phone so it opens without internet
const C='logbook-1', FILES=['./','index.html','manifest.json'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(FILES))));
// Use the saved copy first; go to the internet only if there is none
self.addEventListener('fetch',e=>e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request))));
