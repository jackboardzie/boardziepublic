self.addEventListener('fetch', (event) => {
    if (event.request.method !== 'GET') return;
  
    const requestURL = new URL(event.request.url);
  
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
              .catch(() => cachedResponse || Response.error());
          });
        })
      );
    }
  });
  