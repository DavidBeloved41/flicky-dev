const CACHE_NAME = 'beloved-portfolio-v1';
const urlsToCache = [
    '/',
    '/index.html',
    '/about.html',
    '/skills.html',
    '/projects.html',
    '/contact.html',
    '/styles.css',
    '/contact-styles.css',
    '/main.js',
    '/favicon.svg',
    '/favicon.ico',
    '/profile.jpg.jpg'
];

// Install event - cache resources
self.addEventListener('install', function(event) {
    console.log('BELOVED Service Worker installing...');
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(function(cache) {
                console.log('BELOVED cache opened');
                return cache.addAll(urlsToCache);
            })
            .catch(function(error) {
                console.log('BELOVED cache failed:', error);
            })
    );
});

// Activate event - clean up old caches
self.addEventListener('activate', function(event) {
    console.log('BELOVED Service Worker activating...');
    event.waitUntil(
        caches.keys().then(function(cacheNames) {
            return Promise.all(
                cacheNames.map(function(cacheName) {
                    if (cacheName !== CACHE_NAME) {
                        console.log('BELOVED deleting old cache:', cacheName);
                        return caches.delete(cacheName);
                    }
                })
            );
        })
    );
});

// Fetch event - serve cached content when offline
self.addEventListener('fetch', function(event) {
    event.respondWith(
        caches.match(event.request)
            .then(function(response) {
                // Return cached version or fetch from network
                if (response) {
                    console.log('BELOVED serving from cache:', event.request.url);
                    return response;
                }
                
                console.log('BELOVED fetching from network:', event.request.url);
                return fetch(event.request).then(function(response) {
                    // Don't cache non-successful responses
                    if (!response || response.status !== 200 || response.type !== 'basic') {
                        return response;
                    }
                    
                    // Clone the response for caching
                    const responseToCache = response.clone();
                    
                    caches.open(CACHE_NAME)
                        .then(function(cache) {
                            cache.put(event.request, responseToCache);
                        });
                    
                    return response;
                });
            })
            .catch(function() {
                // Return offline page for navigation requests
                if (event.request.destination === 'document') {
                    return caches.match('/index.html');
                }
            })
    );
});

// Background sync for form submissions
self.addEventListener('sync', function(event) {
    if (event.tag === 'beloved-contact-form') {
        console.log('BELOVED background sync: contact form');
        event.waitUntil(
            // Handle offline form submissions here
            Promise.resolve()
        );
    }
});

// Push notification handling
self.addEventListener('push', function(event) {
    console.log('BELOVED push notification received');
    
    const options = {
        body: event.data ? event.data.text() : 'New update from BELOVED!',
        icon: '/favicon.svg',
        badge: '/favicon.svg',
        vibrate: [100, 50, 100],
        data: {
            dateOfArrival: Date.now(),
            primaryKey: 1
        },
        actions: [
            {
                action: 'explore',
                title: 'Explore',
                icon: '/favicon.svg'
            },
            {
                action: 'close',
                title: 'Close',
                icon: '/favicon.svg'
            }
        ]
    };
    
    event.waitUntil(
        self.registration.showNotification('BELOVED Portfolio', options)
    );
});

// Notification click handling
self.addEventListener('notificationclick', function(event) {
    console.log('BELOVED notification clicked');
    event.notification.close();
    
    if (event.action === 'explore') {
        event.waitUntil(
            clients.openWindow('/')
        );
    }
});

// Message handling from main thread
self.addEventListener('message', function(event) {
    console.log('BELOVED SW received message:', event.data);
    
    if (event.data && event.data.type === 'SKIP_WAITING') {
        self.skipWaiting();
    }
});

console.log('BELOVED Service Worker loaded successfully! ');
