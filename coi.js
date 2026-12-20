/* coi.js – lille service worker til Lytte-Sass.
   Tilføjer to sikkerhedshoveder (COOP/COEP) til appens egne filer, så siden bliver «cross-origin isolated».
   Så må AI'en bruge flere processorkerner på én gang på telefoner uden grafikchip-AI. Den gemmer ingenting og ændrer intet andet. */
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", (e) => {
  const r = e.request;
  if (new URL(r.url).origin !== self.location.origin) return;
  if (r.cache === "only-if-cached" && r.mode !== "same-origin") return;
  e.respondWith(fetch(r).then((res) => {
    if (!res || res.status === 0 || res.type === "opaque") return res;
    const h = new Headers(res.headers);
    h.set("Cross-Origin-Embedder-Policy", "credentialless");
    h.set("Cross-Origin-Opener-Policy", "same-origin");
    return new Response(res.body, { status: res.status, statusText: res.statusText, headers: h });
  }));
});
