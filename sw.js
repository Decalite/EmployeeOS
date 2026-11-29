/* Service worker: shows push notifications and opens the app when tapped. */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('push', function (e) {
  var d = {}; try { d = e.data ? e.data.json() : {}; } catch (x) {}
  e.waitUntil(self.registration.showNotification(d.title || 'EmployeeOS', { body: d.body || '', tag: d.tag || undefined, data: { hash: d.hash || '' } }));
});
self.addEventListener('notificationclick', function (e) {
  e.notification.close(); var h = (e.notification.data && e.notification.data.hash) || '';
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (cs) {
    for (var c of cs) { if ('focus' in c) { if (h) c.navigate(c.url.split('#')[0] + h); return c.focus(); } }
    return self.clients.openWindow('./' + h);
  }));
});
