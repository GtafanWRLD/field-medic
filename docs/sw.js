// Keeps a copy of the site so it opens without internet.
// Other sites share this github.io address, so only caches that start with "fieldmedic-" are ever touched.
const VERSION = "c357f12c1e", URLS = ["./","style.css?v=4f7ab02d82","field.js?v=faa2c322f4","app.js?v=cf1477e213","sync.js?v=497fc38f28","tutor.js?v=3d4804c4a2","icon.svg","site.webmanifest","maps/pharm.svg?v=38d246b092","maps/path.svg?v=cc272f1f45","maps/micro.svg?v=13ebd8a947","data/sympathomimetics.json?v=29cfa2966c","data/sympatholytics.json?v=74c50a837c","data/vasopeptides.json?v=534461e320","data/heartfailure.json?v=9af4baf9fc","data/nitricoxide.json?v=b4ad511cfd","data/respdrugs.json?v=a81f43d151","data/cough.json?v=8386762904","data/serotonin.json?v=4840c4cd37","data/cholinomimetics.json?v=a6de8fd968","data/anticholinergics.json?v=636157c446","data/antihypertensives.json?v=8abdbaccdb","data/antiarrhythmics.json?v=0d9dc79d4a","data/lipids.json?v=9eead4e564","data/diuretics.json?v=014495d71d","data/vessels.json?v=9a6d8b52d8","data/heart.json?v=1eadb7ca73","data/lungs.json?v=999273f7dc","data/labrevision.json?v=7d8e36eba3","data/parasitology.json?v=a6c71c68c7","data/protozoa.json?v=9679d0d4a7","data/vhf.json?v=c93f84f1e0","data/arthropods.json?v=2d05f8bd5c","data/micro-full-mock.json?v=a7b5653942","data/path-circulatory-mock.json?v=44e6e9144e","data/path-respiratory-mock.json?v=6789610be1","data/pharm-autonomic-mock.json?v=9158ae0d4b","data/pharm-full-mock.json?v=bc267b559f","data/pharm-hf-mock.json?v=4f6a4cee06"];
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
