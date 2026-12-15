/* AI研究部ポータル Service Worker
   キャッシュは一切しない（常にネットワーク優先＝素通し）。
   古いページが残る事故を避けるため、fetch はそのままネットワークへ流すだけの最小構成。 */
self.addEventListener('install', function (event) {
  self.skipWaiting();
});
self.addEventListener('activate', function (event) {
  event.waitUntil(self.clients.claim());
});
self.addEventListener('fetch', function (event) {
  event.respondWith(fetch(event.request));
});
