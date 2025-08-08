const CACHE_NAME = 'brand-studio-v1';
const URLS_TO_CACHE = [
    '/',
    '/index.html',
    '/assets/css/style.css',
    '/assets/js/main.js',
    '/assets/js/State.js',
    '/assets/js/UIManager.js',
    '/assets/js/utils/dom.js',
    '/assets/js/components/ThemeToggler.js',
    '/assets/js/components/BrandSettings.js',
    '/assets/js/components/ContentEditor.js',
    '/assets/js/components/BackgroundSettings.js',
    '/assets/js/components/AspectRatio.js',
    '/assets/js/components/TemplateSelector.js',
    '/assets/js/services/AIContent.js',
    '/assets/js/services/Export.js',
    '/assets/js/services/Collaboration.js',
    '/assets/img/icon-192.png',
    '/assets/img/icon-512.png'
];

// Install the service worker and cache the app shell
self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then((cache) => {
                console.log('Opened cache');
                return cache.addAll(URLS_TO_CACHE);
            })
    );
});

// Intercept fetch requests and serve from cache if available
self.addEventListener('fetch', (event) => {
    event.respondWith(
        caches.match(event.request)
            .then((response) => {
                // Cache hit - return response
                if (response) {
                    return response;
                }
                // Not in cache - fetch from network
                return fetch(event.request);
            })
    );
});

// Clean up old caches on activation
self.addEventListener('activate', (event) => {
    const cacheWhitelist = [CACHE_NAME];
    event.waitUntil(
        caches.keys().then((cacheNames) => {
            return Promise.all(
                cacheNames.map((cacheName) => {
                    if (cacheWhitelist.indexOf(cacheName) === -1) {
                        return caches.delete(cacheName);
                    }
                })
            );
        })
    );
});
