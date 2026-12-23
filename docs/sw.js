// Keeps a copy of the site so it opens without internet.
// Other sites share this github.io address, so only caches that start with "fieldmedic-" are ever touched.
const VERSION = "954df9c19f", URLS = ["./","style.css?v=7a8c8f0043","field.js?v=206462526d","app.js?v=6634394367","sync.js?v=503575f953","tutor.js?v=e18b4f7322","icon.svg","site.webmanifest","maps/pharm.svg?v=38d246b092","maps/path.svg?v=cc272f1f45","maps/micro.svg?v=13ebd8a947","data/sympathomimetics.json?v=29cfa2966c","data/sympatholytics.json?v=1a238c647e","data/vasopeptides.json?v=c2c2d1ab71","data/heartfailure.json?v=9af4baf9fc","data/nitricoxide.json?v=b4ad511cfd","data/respdrugs.json?v=b03974d872","data/cough.json?v=b660ba3fb6","data/serotonin.json?v=84a440a8fa","data/cholinomimetics.json?v=1d5e08ff07","data/anticholinergics.json?v=b509b77aa2","data/antihypertensives.json?v=8abdbaccdb","data/antiarrhythmics.json?v=0d9dc79d4a","data/lipids.json?v=0f35514ac8","data/diuretics.json?v=c996d61a03","data/vessels.json?v=9a6d8b52d8","data/heart.json?v=b0138e28f3","data/lungs.json?v=89c7aabd6a","data/labrevision.json?v=5ebc04892b","data/parasitology.json?v=a6c71c68c7","data/protozoa.json?v=565f20a227","data/vhf.json?v=76eeffdb1e","data/arthropods.json?v=5ba1079d84","data/micro-full-mock.json?v=a7b5653942","data/path-circulatory-mock.json?v=44e6e9144e","data/path-respiratory-mock.json?v=6789610be1","data/pharm-autonomic-mock.json?v=9158ae0d4b","data/pharm-full-mock.json?v=bc267b559f","data/pharm-hf-mock.json?v=4f6a4cee06"];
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
