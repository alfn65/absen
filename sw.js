self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  if (e.request.mode !== "navigate") return;
  e.respondWith(fetch(e.request.url, { cache: "no-store" }).catch(() =>
    new Response("<h3>Tidak ada internet. Coba buka lagi.</h3>", { headers: { "Content-Type": "text/html; charset=utf-8" } })));
});
