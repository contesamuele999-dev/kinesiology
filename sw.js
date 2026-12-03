/* sw.js — service worker per PWA offline (app shell + dati).
   Bump CACHE ad ogni release per invalidare la cache. */
const CACHE = "fisiologia-v50";
const ASSETS = [
  "./",
  "./index.html",
  "./privacy.html",
  "./termini.html",
  "./manifest.webmanifest",
  "./assets/css/style.css",
  "./assets/css/pazienti.css",
  "./assets/vendor/three.min.js",
  "./assets/js/data.js",
  "./assets/js/modi_data.js",
  "./assets/js/punti_data.js",
  "./assets/js/corpo_data.js",
  "./assets/js/manichino.js",
  "./assets/js/meridiani_data.js",
  "./assets/js/meridiani.js",
  "./assets/js/tavole.js",
  "./assets/js/costituzioni_data.js",
  "./assets/js/costituzioni.js",
  "./assets/js/manuali/occhi.js",
  "./assets/js/manuali/sindromi.js",
  "./assets/js/manuali/neurogastro.js",
  "./assets/js/manuali/cuore.js",
  "./assets/js/manuali/basi-vita.js",
  "./assets/js/manuali/monitoraggio.js",
  "./assets/js/manuali/atteggiamenti.js",
  "./assets/js/manuali.js",
  "./assets/js/links.js",
  "./assets/js/config.js",
  "./assets/js/apk.js",
  "./assets/js/store.js",
  "./assets/js/pazienti.js",
  "./assets/js/app.js",
  "./assets/js/punti.js",
  "./assets/favicon.svg",
  "./assets/icon-192.png",
  "./assets/icon-512.png",
  "./assets/apple-touch-icon.png",
  "./assets/modi/riflessologia_mano.jpg",
  "./assets/modi/riflessologia_piede.jpg",
  "./assets/modi/tabella_riferimento.png",
  "./assets/modi/acutouch_anteriore.png",
  "./assets/modi/acutouch_posteriore.png",
  "./assets/modi/matrice_genealogia.png",
  "./assets/modi/modi_digitali.png",
  "./assets/modi/mano_agopressione.png",
  "./assets/modi/mano_amore.png",
  "./assets/modi/mano_essenze.png",
  "./assets/modi/mano_more_mode.png",
  "./assets/modi/mano_more_other.png",
  "./assets/modi/mano_more_same.png",
  "./assets/modi/mano_ologramma.png",
  "./assets/modi/mano_priorita.png",
  "./assets/modi/mano_suono.png",
  "./assets/modi/mano_tempo.png"
];

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Network-first: online si vede sempre l'ultima versione pubblicata (prima
// lo stale-while-revalidate mostrava la vecchia fino al secondo caricamento);
// offline si risponde dalla cache, aggiornata a ogni risposta buona.
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  e.respondWith(
    fetch(req).then((res) => {
      if (res && res.status === 200 && res.type === "basic") {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(req, copy));
      }
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: true }))
  );
});
