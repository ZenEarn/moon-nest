const CACHE_NAME = "moon-nest-v3";
const APP_FILES = [
  "./",
  "./index.html",
  "./manifest.json",
  "./app_icon.png",
  "./home_hero.png",
  "./luna_upload.png",
  "./luna.png",
  "./fable.png",
  "./twinkle.png",
  "./friends_preview.png",
  "./icon_breathing.png",
  "./icon_sounds.png",
  "./icon_stars.png",
  "./icon_story.png",
  "./story_cover.png",
  "./story.mp4",
  "./forest.m4a",
  "./rainforest.m4a",
  "./Ocean.m4a",
  "./music.m4a"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_FILES))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") {
    return;
  }

  if (event.request.mode === "navigate") {
    event.respondWith(
      fetch(event.request)
        .then((response) => {
          if (response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put("./index.html", copy));
          }
          return response;
        })
        .catch(() => caches.match("./index.html"))
    );
    return;
  }

  event.respondWith(
    caches.match(event.request).then((cached) => {
      const network = fetch(event.request).then((response) => {
        if (response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return response;
      });

      return cached || network;
    })
  );
});
