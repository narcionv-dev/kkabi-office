/* 까비 비서실 - 오프라인 캐시 */
const CACHE = 'kkabi-office-v62';
const ASSETS = ['./', './index.html', './manifest.webmanifest', './favicon.svg', './icons/icon-192.png', './icons/icon-512.png', './fx/', './fx/index.html', './fx/assets/scene-daily.webp', './fx/assets/scene-daily.jpg', './fx/assets/scene-drive.webp', './fx/assets/scene-drive.jpg', './lens/', './lens/index.html', './lens/assets/scene-daily.webp', './lens/assets/scene-daily.jpg', './lens/assets/scene-drive.webp', './lens/assets/scene-drive.jpg','./fx/assets/coat-night.webp','./fx/assets/coat-night.jpg','./fx/assets/coat-scratch.webp','./fx/assets/coat-scratch.jpg','./fx/assets/coat-fingerprint.webp','./fx/assets/coat-fingerprint.jpg','./lens/assets/coat-night.webp','./lens/assets/coat-night.jpg','./lens/assets/coat-scratch.webp','./lens/assets/coat-scratch.jpg','./lens/assets/coat-fingerprint.webp','./lens/assets/coat-fingerprint.jpg','./fx/assets/scene-water.webp','./fx/assets/scene-water.jpg','./fx/assets/scene-road.webp','./fx/assets/scene-road.jpg','./fx/assets/scene-car.webp','./fx/assets/scene-car.jpg','./fx/assets/scene-street.webp','./fx/assets/scene-street.jpg','./fx/assets/scene-near-far.webp','./fx/assets/scene-near-far.jpg','./fx/assets/scene-road-sun.webp','./fx/assets/scene-indoor.webp','./fx/assets/scene-monitor.webp','./fx/assets/scene-drive-night.webp','./fx/assets/eye-lens.webp','./fx/assets/glare-water.webp','./fx/assets/glare-road.webp','./fx/assets/glare-car.webp'];

/* 설치 시에는 브라우저 HTTP 캐시를 건너뛰고 받아, 방금 배포된 화면이 담기게 한다. */
function freshRequests(list) {
  return list.map(u => new Request(u, { cache: 'reload' }));
}

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE)
      .then(c => c.addAll(freshRequests(ASSETS)).catch(() => c.addAll(freshRequests(ASSETS.filter(a => !/\/(fx|lens)\/(index\.html)?$/.test(a))))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  /* 화면(navigation)은 네트워크를 먼저 본다 — 새로 배포한 화면이 옛 캐시에 가려지지 않게.
     오프라인이거나 실패하면 캐시로 되돌아간다. */
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req).then(res => {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(req, copy)).catch(() => {});
        return res;
      }).catch(() => caches.match(req).then(hit => hit || caches.match('./index.html')))
    );
    return;
  }
  e.respondWith(
    caches.match(req).then(hit => hit || fetch(req).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(req, copy)).catch(() => {});
      return res;
    }).catch(() => caches.match('./index.html')))
  );
});
