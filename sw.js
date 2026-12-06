/* 까비 비서실 - 오프라인 캐시 */
const CACHE = 'kkabi-office-v15';
const ASSETS = ['./', './index.html', './manifest.webmanifest', './favicon.svg', './icons/icon-192.png', './icons/icon-512.png', './fx/', './fx/index.html', './lens/', './lens/index.html', './lens/assets/scene-daily.webp', './lens/assets/scene-daily.jpg', './lens/assets/scene-drive.webp', './lens/assets/scene-drive.jpg'];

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
  e.respondWith(
    caches.match(req).then(hit => hit || fetch(req).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(req, copy)).catch(() => {});
      return res;
    }).catch(() => caches.match('./index.html')))
  );
});
