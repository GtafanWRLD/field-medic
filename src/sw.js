// Keeps a copy of the site so it opens without internet.
// Other sites share this github.io address, so only caches that start with "fieldmedic-" are ever touched.
const VERSION = /*VERSION*/null, URLS = /*URLS*/null;
const SHELL = "fieldmedic-" + VERSION, FONTS = "fieldmedic-fonts";

self.addEventListener("install", e => {
  e.waitUntil(caches.open(SHELL).then(c => c.addAll(URLS.map(u => new Request(u, { cache: "reload" })))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("fieldmedic-") && k !== SHELL && k !== FONTS).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  const u = new URL(e.request.url);
  if (/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)) {
    e.respondWith(caches.open(FONTS).then(async c => {
      const hit = await c.match(e.request); if (hit) return hit;
      const r = await fetch(e.request); if (r.ok || r.type === "opaque") c.put(e.request, r.clone()); return r;
    }));
    return;
  }
  if (u.origin !== location.origin || !u.href.startsWith(self.registration.scope)) return;
  if (e.request.mode === "navigate") { // newest page when online, saved page when not
    e.respondWith(fetch(e.request).catch(() => caches.match("./", { cacheName: SHELL })));
    return;
  }
  e.respondWith(caches.match(e.request, { cacheName: SHELL }).then(hit => hit || fetch(e.request)));
});
