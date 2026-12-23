/* 까비 비서실 - 오프라인 캐시 */
const CACHE = 'kkabi-office-v113';
/* P0 속도 최적화(v113): 예전에는 install에서 6개 페이지의 이미지·데이터 스크립트까지 176개를
   한꺼번에 받았다. 이제 install에는 최소 공용 셸(각 페이지의 HTML·매니페스트·공용 아이콘)만 담고,
   이미지·스크립트 등 나머지 같은 출처 정적 자산은 런타임 캐시(처음 요청될 때 저장)로 맡긴다.
   · 페이지 HTML: /, /fx/, /lens/, /dinner/, /contact/, /hub/, /mark/ — 7개
   · ASSETS는 17개 이하 핵심만 유지한다(늘리지 않는다).
   · /fx/assets/*, /lens/assets/*, /contact/assets/*, /mark/*.js, /mark/varilux-symbols/* 등은
     페이지가 실제로 요청할 때 아래 fetch 핸들러가 같은 CACHE에 담는다. */
const ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './favicon.svg',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png',
  './fx/index.html',
  './fx/manifest.webmanifest',
  './lens/index.html',
  './dinner/index.html',
  './dinner/manifest.webmanifest',
  './contact/index.html',
  './contact/manifest.webmanifest',
  './hub/index.html',
  './mark/index.html'
];

/* 설치 시에는 브라우저 HTTP 캐시를 건너뛰고 받아, 방금 배포된 화면이 담기게 한다.
   한 파일이 실패해도 나머지는 그대로 캐시한다(설치 자체가 깨지지 않게). */
function freshRequests(list) {
  return list.map(u => new Request(u, { cache: 'reload' }));
}

/* 오프라인 폴백은 요청한 경로에 맞는 화면으로 — /dinner/가 비서실 홈으로 뜨지 않게. */
function fallbackFor(url) {
  if (/\/dinner\/(index\.html)?$/.test(url.pathname)) return './dinner/index.html';
  if (/\/fx\/(index\.html)?$/.test(url.pathname)) return './fx/index.html';
  if (/\/lens\/(index\.html)?$/.test(url.pathname)) return './lens/index.html';
  if (/\/contact\/(index\.html)?$/.test(url.pathname)) return './contact/index.html';
  if (/\/hub\/(index\.html)?$/.test(url.pathname)) return './hub/index.html';
  if (/\/mark\/(index\.html)?$/.test(url.pathname)) return './mark/index.html';
  return './index.html';
}

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE)
      .then(c => Promise.all(freshRequests(ASSETS).map(req => c.add(req).catch(() => {}))))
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
     오프라인이거나 실패하면 캐시 → 같은 경로의 화면 순서로 되돌아간다. */
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req).then(res => {
        if (res.ok && res.status === 200) {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(req, copy)).catch(() => {});
        }
        return res;
      }).catch(() => caches.match(req).then(hit => hit || caches.match(fallbackFor(url))))
    );
    return;
  }
  /* 정적 자산은 캐시 우선(cache-first) — 한 번 받아 두면 다음부터는 캐시에서 즉시 꺼낸다.
     install에서 미리 받지 않고, 페이지가 실제로 요청할 때 그때 같은 CACHE에 담는다(런타임 캐시). */
  e.respondWith(
    caches.match(req).then(hit => {
      if (hit) return hit;
      return fetch(req).then(res => {
        if (res.ok && res.status === 200) {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(req, copy)).catch(() => {});
        }
        return res;
      }).catch(() => {
        /* 오프라인에서 못 꺼낸 이미지·스크립트에 HTML 문서를 돌려주면 안 된다 */
        if (req.destination === 'document' || req.mode === 'navigate') return caches.match(fallbackFor(url));
        return Response.error();
      });
    })
  );
});
