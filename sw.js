/* 까비 비서실 - 오프라인 캐시 */
const CACHE = 'kkabi-office-v116';
/* P0 속도 최적화(v113 → v114): install에서 무거운 서브페이지 HTML과 서브 매니페스트까지
   미리 받던 것을 더 줄여, install에는 루트 셸 5개만 담는다.
   · 루트 셸: ./, ./index.html, ./manifest.webmanifest, ./favicon.svg, ./icons/icon-192.png
   · /fx/, /lens/, /dinner/, /contact/, /hub/, /mark/ 의 HTML·매니페스트·아이콘과
     /fx/assets/*, /lens/assets/*, /contact/assets/*, /mark/*.js, /mark/varilux-symbols/* 등
     나머지 같은 출처 자산은 모두 페이지가 실제로 요청할 때 아래 fetch 핸들러가 같은 CACHE에 담는다(런타임 캐시).
   · 한 번 방문한 서브페이지는 navigate 응답(또는 첫 방문 활성화 시 cacheOpenClients)이 CACHE에 담기므로 오프라인에서도 열린다.
     아래 fallbackFor()의 페이지별 오프라인 폴백은 그대로 유지한다. */
const ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './favicon.svg',
  './icons/icon-192.png'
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

/* 같은 화면의 두 주소('/hub/' ↔ '/hub/index.html') 중 한쪽으로 방문했으면,
   다른 쪽 주소로 오프라인 진입해도 같은 캐시에서 열리도록 짝 주소를 만든다. */
function altUrlFor(url) {
  if (/\/index\.html$/.test(url)) return url.replace(/index\.html$/, '');
  if (/\/$/.test(url)) return url + 'index.html';
  return '';
}

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE)
      .then(c => Promise.all(freshRequests(ASSETS).map(req => c.add(req).catch(() => {}))))
      .then(() => self.skipWaiting())
  );
});

/* 첫 방문에는 서비스워커가 아직 페이지를 제어하기 전이라 그 화면(navigation)과 그 안의 자원 요청이
   아래 fetch 핸들러를 거치지 않는다. 그래도 '한 번 방문한 페이지는 오프라인에서도 열린다'가 유지되도록,
   활성화 직후 지금 열린 창의 문서 1건과 그 문서가 바로 받는 같은 출처 자원만 런타임 캐시에 담아 둔다
   (이미 캐시에 있으면 건너뛴다. lazy 이미지는 담지 않는다). */
function warmPageAssets(cache, docUrl, html) {
  const base = new URL(docUrl);
  const list = [];
  let m;
  const linkRe = /<link\b[^>]*>/gi;
  while ((m = linkRe.exec(html))) {
    if (!/\brel\s*=\s*["'][^"']*(?:manifest|icon|stylesheet|preload)/i.test(m[0])) continue;
    const hm = /\bhref\s*=\s*["']([^"']+)["']/i.exec(m[0]);
    if (hm) list.push(hm[1]);
  }
  const scriptRe = /<script\b[^>]*\bsrc\s*=\s*["']([^"']+)["'][^>]*>/gi;
  while ((m = scriptRe.exec(html))) list.push(m[1]);
  const imgRe = /<img\b[^>]*>/gi;
  while ((m = imgRe.exec(html))) {
    if (/\bloading\s*=\s*["']lazy/i.test(m[0])) continue;
    const sm = /\bsrc\s*=\s*["']([^"']+)["']/i.exec(m[0]);
    if (sm) list.push(sm[1]);
  }
  return Promise.all(list.map(u => {
    let abs;
    try {
      abs = new URL(u, base);
      if (abs.origin !== base.origin) return null;
      abs.hash = '';
    } catch (err) { return null; }
    return cache.match(abs.href).then(hit => {
      if (hit) return;
      return fetch(abs.href).then(res => {
        if (res && res.ok && res.status === 200) return cache.put(abs.href, res);
      }).catch(() => {});
    }).catch(() => {});
  }));
}

function cacheOpenClients() {
  if (!self.clients || !self.clients.matchAll) return Promise.resolve();
  return self.clients.matchAll({ type: 'window', includeUncontrolled: true })
    .then(list => Promise.all(list.map(client => {
      let url;
      try {
        const u = new URL(client.url);
        u.hash = '';
        url = u.href;
      } catch (err) { return Promise.resolve(); }
      if (url.indexOf(self.registration.scope) !== 0) return Promise.resolve();
      const alt = altUrlFor(url);
      return caches.open(CACHE)
        .then(cache => cache.match(url).then(hit => {
          if (hit) return;
          return fetch(url).then(res => {
            if (!res || !res.ok || res.status !== 200) return;
            const altCopy = alt ? res.clone() : null;
            return cache.put(url, res.clone())
              .then(() => alt ? cache.put(alt, altCopy) : null)
              .then(() => res.text())
              .then(html => warmPageAssets(cache, url, html))
              .catch(() => {});
          }).catch(() => {});
        }))
        .catch(() => {});
    })));
}

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
      .then(() => cacheOpenClients())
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
          const alt = altUrlFor(req.url);
          const copy = res.clone();
          const altCopy = alt ? res.clone() : null;
          caches.open(CACHE).then(c => {
            c.put(req, copy).catch(() => {});
            if (alt) c.put(alt, altCopy).catch(() => {});
          }).catch(() => {});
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
