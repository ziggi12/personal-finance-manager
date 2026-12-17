const key = "pfm-v311-" + self.registration.scope;
self.addEventListener("install", (e) =>
  e.waitUntil(
    caches
      .open(key)
      .then((c) =>
        c.addAll([
          "./",
          "./index.html",
          "./manifest.webmanifest",
          "./foglie.svg",
          "./spese-311.png","./oro-311.png",
          "./icon-192.png",
          "./icon-512.png",
        ]),
      )
      .then(() => self.skipWaiting()),
  ),
);
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", (e) => {
  if (
    e.request.method !== "GET" ||
    !e.request.url.startsWith(self.registration.scope)
  )
    return;
  e.respondWith(
    fetch(e.request).catch(async () => {
      let c = await caches.open(key);
      return (
        (await c.match(e.request, { ignoreSearch: true })) ||
        (await c.match("./index.html"))
      );
    }),
  );
});
