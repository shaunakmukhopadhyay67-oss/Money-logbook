// Saves a copy of the app on the phone so it opens without internet
const C='logbook-2', FILES=['./','index.html','manifest.json'];
// Download fresh copies and switch to them straight away
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))))});
// Delete the old version's saved copy
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('logbook-')&&n!==C).map(n=>caches.delete(n))))));
// Use the saved copy first; go to the internet only if there is none
self.addEventListener('fetch',e=>e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request))));
