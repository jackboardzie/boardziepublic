self.addEventListener('install', (event) => {
    self.skipWaiting(); // activate immediately
  });
  
  self.addEventListener('activate', (event) => {
    clients.claim(); // become active right away
  });
  
  // Cache tiles, Street View images
  self.addEventListener('fetch', (event) => {
    const requestURL = new URL(event.request.url);
  
    // Cache Google Maps tiles & images
    if (
      requestURL.hostname.includes('googleapis.com') ||
      requestURL.hostname.includes('gstatic.com') ||
      requestURL.hostname.includes('googleusercontent.com') ||
      requestURL.href.includes('/maps/api/streetview')
    ) {
      event.respondWith(
        caches.open('google-maps-cache-v1').then((cache) => {
          return cache.match(event.request).then((cachedResponse) => {
            if (cachedResponse) return cachedResponse;
  
            return fetch(event.request)
              .then((networkResponse) => {
                if (networkResponse.ok) {
                  cache.put(event.request, networkResponse.clone());
                }
                return networkResponse;
              })
              .catch(() => {
                return cachedResponse || Response.error(); // fallback
              });
          });
        })
      );
    }
  });
  