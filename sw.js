const CACHE_NAME = 'reminder-app-v1';

// Install Service Worker
self.addEventListener('install', event => {
  self.skipWaiting();
});

// Activate Service Worker  
self.addEventListener('activate', event => {
  event.waitUntil(self.clients.claim());
});

// Handle Push Notifications
self.addEventListener('push', event => {
  const data = event.data ? event.data.json() : {};
  
  const title = data.title || '🔔 මතක් කිරීම';
  const options = {
    body: data.body || 'ඔබට මතක් කිරීමක් තියෙනවා!',
    icon: 'https://cdn-icons-png.flaticon.com/512/2693/2693574.png',
    badge: 'https://cdn-icons-png.flaticon.com/512/2693/2693574.png',
    vibrate: [200, 100, 200, 100, 200],
    sound: 'default',
    requireInteraction: true,
    tag: 'reminder-notification',
    renotify: true
  };
  
  event.waitUntil(
    self.registration.showNotification(title, options)
  );
});

// Handle Notification Click
self.addEventListener('notificationclick', event => {
  event.notification.close();
  event.waitUntil(
    clients.openWindow('/reminder-app2/')
  );
});

// Handle Background Sync
self.addEventListener('sync', event => {
  if (event.tag === 'sync-reminders') {
    event.waitUntil(Promise.resolve());
  }
});
