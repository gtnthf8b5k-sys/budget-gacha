const CACHE="budget-gacha-v1";
const FILES=["./","./index.html","./manifest.webmanifest",
"./assets/01.jpeg","./assets/02.jpeg","./assets/03.jpeg","./assets/04.jpeg","./assets/05.jpeg",
"./assets/06.jpeg","./assets/07.jpeg","./assets/08.jpeg","./assets/09.jpeg","./assets/10.jpeg"];
self.addEventListener("install",e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES))));
self.addEventListener("fetch",e=>e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request))));
