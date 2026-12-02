// Increment the version when changing any catalog asset.
const cacheName = "fieldstore-catalog-v1";
const assets = ["/catalog.html", "/catalog.css", "/catalog.js"];

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(cacheName);
    await cache.addAll(assets.map(path => new Request(path, { cache: "reload" })));
    await self.skipWaiting();
  })());
});
self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (key.startsWith("fieldstore-catalog-") && key !== cacheName) await caches.delete(key);
    }
    await self.clients.claim();
  })());
});
self.addEventListener("fetch", event => {
  const url = new URL(event.request.url);
  if (event.request.method !== "GET" || url.origin !== self.location.origin) return;
  const path = url.pathname === "/" && event.request.mode === "navigate" ? "/catalog.html" : url.pathname;
  if (assets.includes(path)) {
    event.respondWith(caches.open(cacheName).then(async cache => (await cache.match(path)) || fetch(path)));
  }
});

