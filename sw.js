// Service Worker para Mi Negocio App
const CACHE_NAME = 'mi-negocio-v1.0.0';
const urlsToCache = [
    '/',
    '/index.html',
    '/app.js',
    '/manifest.json',
    'https://cdn.tailwindcss.com',
    'https://fonts.googleapis.com/css2?family=Coda&family=Hedvig+Letters+Sans&family=Jersey+15&family=Jersey+20+Charted&family=Liter&family=Luckiest+Guy&family=Oranienbaum&family=Press+Start+2P&family=Quattrocento+Sans&family=Sorts+Mill+Goudy&family=Unna&display=swap',
    'https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.0.0/css/all.min.css',
    'https://cdn.plot.ly/plotly-latest.min.js',
    'https://cdn.jsdelivr.net/npm/echarts@5.4.0/dist/echarts.min.js',
    'https://cdn.jsdmirror.com/npm/mathjax@3.2.2/es5/tex-svg.min.js'
];

// Instalar Service Worker
self.addEventListener('install', event => {
    console.log('Service Worker: Instalando...');
    
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => {
                console.log('Service Worker: Cache abierto');
                return cache.addAll(urlsToCache);
            })
            .then(() => {
                console.log('Service Worker: Todos los recursos cacheados');
                return self.skipWaiting();
            })
            .catch(error => {
                console.log('Service Worker: Error al cachear', error);
            })
    );
});

// Activar Service Worker
self.addEventListener('activate', event => {
    console.log('Service Worker: Activando...');
    
    event.waitUntil(
        caches.keys().then(cacheNames => {
            return Promise.all(
                cacheNames.map(cacheName => {
                    if (cacheName !== CACHE_NAME) {
                        console.log('Service Worker: Eliminando cache antiguo', cacheName);
                        return caches.delete(cacheName);
                    }
                })
            );
        }).then(() => {
            console.log('Service Worker: Activado');
            return self.clients.claim();
        })
    );
});

// Interceptar peticiones
self.addEventListener('fetch', event => {
    console.log('Service Worker: Interceptando petición', event.request.url);
    
    event.respondWith(
        caches.match(event.request)
            .then(response => {
                // Si está en cache, devolver la respuesta cacheada
                if (response) {
                    console.log('Service Worker: Respondiendo desde cache', event.request.url);
                    return response;
                }
                
                // Si no está en cache, hacer la petición a la red
                console.log('Service Worker: Haciendo petición a la red', event.request.url);
                return fetch(event.request)
                    .then(response => {
                        // Si la respuesta es válida, cachearla
                        if (response && response.status === 200 && response.type === 'basic') {
                            const responseClone = response.clone();
                            
                            caches.open(CACHE_NAME)
                                .then(cache => {
                                    console.log('Service Worker: Cacheando nueva respuesta', event.request.url);
                                    cache.put(event.request, responseClone);
                                });
                        }
                        
                        return response;
                    })
                    .catch(error => {
                        console.log('Service Worker: Error en la petición', error);
                        
                        // Si es una petición a HTML y falla, devolver la página offline
                        if (event.request.destination === 'document') {
                            return caches.match('/index.html');
                        }
                    });
            })
    );
});

// Sincronización en segundo plano
self.addEventListener('sync', event => {
    console.log('Service Worker: Sincronización en segundo plano', event.tag);
    
    if (event.tag === 'background-sync') {
        event.waitUntil(
            // Aquí podrías sincronizar datos con un servidor
            new Promise(resolve => {
                console.log('Service Worker: Ejecutando sincronización en segundo plano');
                // Simular sincronización
                setTimeout(() => {
                    console.log('Service Worker: Sincronización completada');
                    resolve();
                }, 2000);
            })
        );
    }
});

// Notificaciones push
self.addEventListener('push', event => {
    console.log('Service Worker: Notificación push recibida');
    
    const options = {
        body: 'Tienes una nueva notificación de Mi Negocio',
        icon: '/icon-192.png',
        badge: '/badge-72.png',
        vibrate: [100, 50, 100],
        data: {
            dateOfArrival: Date.now(),
            primaryKey: 1
        },
        actions: [
            {
                action: 'explore',
                title: 'Abrir app',
                icon: '/checkmark.png'
            },
            {
                action: 'close',
                title: 'Cerrar',
                icon: '/xmark.png'
            }
        ]
    };
    
    if (event.data) {
        const data = event.data.json();
        options.body = data.body || options.body;
        options.title = data.title || 'Mi Negocio';
    }
    
    event.waitUntil(
        self.registration.showNotification('Mi Negocio', options)
    );
});

// Manejar acciones de notificación
self.addEventListener('notificationclick', event => {
    console.log('Service Worker: Click en notificación');
    
    event.notification.close();
    
    if (event.action === 'explore') {
        event.waitUntil(
            clients.openWindow('/')
        );
    }
});

// Actualización del Service Worker
self.addEventListener('message', event => {
    if (event.data && event.data.type === 'SKIP_WAITING') {
        self.skipWaiting();
    }
});

// Manejo de errores
self.addEventListener('error', event => {
    console.error('Service Worker: Error', event.error);
});

self.addEventListener('unhandledrejection', event => {
    console.error('Service Worker: Rechazo no manejado', event.reason);
});

console.log('Service Worker: Cargado');