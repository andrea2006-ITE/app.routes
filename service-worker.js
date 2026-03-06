self.addEventListener("install", function(e) {
    e.waitUntil(
        caches.open("iloilo-cache").then(function(cache) {
            return cache.addAll([
                "routes/app.routes/index.html",
                "routes/app.routes/icon-192.png",
                "routes/app.routes/icon-512.png",
                "routes/app.routes/manifest.json"
            ]);
        })
    );
});