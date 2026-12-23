/* 까비 비서실 - 오프라인 캐시 */
const CACHE = 'kkabi-office-v112';
const ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './favicon.svg',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './fx/',
  './fx/index.html',
  './fx/manifest.webmanifest',
  './lens/',
  './lens/index.html',
  './dinner/',
  './dinner/index.html',
  './dinner/manifest.webmanifest',
  './contact/',
  './contact/index.html',
  './contact/manifest.webmanifest',
  './hub/',
  './hub/index.html',
  './hub/assets/tax-refund-qr.png',
  './contact/assets/myday-spherical.webp',
  './contact/assets/myday-toric.webp',
  './contact/assets/clariti-1-day.webp',
  './contact/assets/clariti-1-day-toric.webp',
  './contact/assets/biofinity.webp',
  './contact/assets/biofinity-toric.webp',
  './contact/assets/dailies-total-one.webp',
  './contact/assets/dailies-total-one-toric.webp',
  './contact/assets/total-30-spherical.webp',
  './contact/assets/total-30-toric.webp',
  './contact/assets/precision-1-spherical.webp',
  './contact/assets/precision-1-toric.webp',
  './contact/assets/acuvue-define-new.webp',
  './contact/assets/acuvue-define-young.webp',
  './contact/assets/acuvue-moist-1day.webp',
  './contact/assets/acuvue-oasys-1day.webp',
  './contact/assets/acuvue-oasys-2week.webp',
  './contact/assets/acuvue-oasys-max-1day.webp',
  './contact/assets/acuvue-vita-spherical.webp',
  './contact/assets/acuvue-moist-1day-toric.webp',
  './contact/assets/acuvue-oasys-1day-toric.webp',
  './contact/assets/acuvue-oasys-2week-toric.webp',
  './contact/assets/acuvue-oasys-max-1day-toric.webp',
  './contact/assets/acuvue-vita-toric.webp',
  './contact/assets/acuvue-moist-1day-multifocal.webp',
  './contact/assets/acuvue-oasys-max-1day-multifocal.webp',
  './contact/assets/acuvue-oasys-max-multifocal-toric.webp',
  './contact/assets/biofinity-energys.webp',
  './contact/assets/biofinity-xr.webp',
  './contact/assets/proclear-1day.webp',
  './contact/assets/myday-multifocal.webp',
  './contact/assets/proclear-1day-multifocal.webp',
  './contact/assets/air-optix-night-day.webp',
  './contact/assets/air-optix-plus-hydraglyde.webp',
  './contact/assets/precision7-spherical.webp',
  './contact/assets/precision7-toric.webp',
  './contact/assets/air-optix-plus-hydraglyde-multifocal.webp',
  './contact/assets/dailies-total-one-multifocal.webp',
  './contact/assets/total-30-multifocal.webp',
  './contact/assets/biotrue-oneday-spherical.webp',
  './contact/assets/naturelle.webp',
  './contact/assets/soflens.webp',
  './contact/assets/ultra-1day.webp',
  './contact/assets/ultra-monthly-spherical.webp',
  './contact/assets/biotrue-oneday-toric.webp',
  './contact/assets/soflens-toric.webp',
  './contact/assets/ultra-monthly-toric.webp',
  './contact/assets/biotrue-oneday-multifocal.webp',
  './contact/assets/clalen-alicia-toric.webp',
  './contact/assets/davich-air-routine.webp',
  './contact/assets/davich-aqua-spherical-2p.webp',
  './contact/assets/davich-balancy.webp',
  './contact/assets/davich-belle-likeyou.webp',
  './contact/assets/davich-cloud.webp',
  './contact/assets/davich-forea-fixing.webp',
  './contact/assets/davich-merci-scotch.webp',
  './contact/assets/davich-mute-newrich.webp',
  './contact/assets/davich-new-miracle.webp',
  './contact/assets/davich-pure-ring.webp',
  './contact/assets/davich-selene.webp',
  './contact/assets/davich-wooju.webp',
  './contact/assets/davich-air-routine-toric.webp',
  './contact/assets/lacelle-daily.webp',
  './contact/assets/lacelle-monthly.webp',
  './contact/assets/optima-fw.webp',
  './contact/assets/ultra-1day-multifocal.webp',
  './contact/assets/ultra-monthly-multifocal.webp',
  './contact/assets/clalen-o2o2.webp',
  './contact/assets/clalen-jazz-black.webp',
  './contact/assets/clalen-rhapsody.webp',
  './contact/assets/clalen-soul-brown.webp',
  './contact/assets/clalen-suzy-gray.webp',
  './contact/assets/clalen-halo-toric.webp',
  './contact/assets/clalen-o2o2-toric.webp',
  './contact/assets/davich-aqua.webp',
  './contact/assets/davich-aqua-toric.webp',
  './contact/assets/davich-diary.webp',
  './contact/assets/davich-lovelymix.webp',
  './contact/assets/davich-dearb.webp',
  './contact/assets/davich-new-starry.webp',
  './contact/assets/davich-routine.webp',
  './mark/',
  './mark/index.html',
  './mark/markings.js',
  './mark/hoya-amplitude-20260401.js',
  './mark/hoya-2026-kr.js',
  './mark/hoya-2026-price.js',
  './mark/essilor-nikon-2026-kr.js',
  './mark/price-global-2026.js',
  './mark/varilux-symbols/varilux-comfort-drx.png',
  './mark/varilux-symbols/varilux-comfort-max-fit.png',
  './mark/varilux-symbols/varilux-comfort-max.png',
  './mark/varilux-symbols/varilux-comfort-short-drx.png',
  './mark/varilux-symbols/varilux-immersia-mid.png',
  './mark/varilux-symbols/varilux-immersia-room.png',
  './mark/varilux-symbols/varilux-physio-drx.png',
  './mark/varilux-symbols/varilux-physio-extensee-ce.png',
  './mark/varilux-symbols/varilux-physio-extensee-track.png',
  './mark/varilux-symbols/varilux-physio-extensee.png',
  './mark/varilux-symbols/varilux-physio-short-drx.png',
  './mark/varilux-symbols/varilux-physio-w3-plus-eyecode-nasal.png',
  './mark/varilux-symbols/varilux-physio-w3-plus-eyecode-temporal.png',
  './mark/varilux-symbols/varilux-physio-w3-plus-fit-nasal.png',
  './mark/varilux-symbols/varilux-physio-w3-plus-fit-temporal.png',
  './mark/varilux-symbols/varilux-physio-w3-plus-nasal.png',
  './mark/varilux-symbols/varilux-physio-w3-plus-temporal.png',
  './mark/varilux-symbols/varilux-shift.png',
  './mark/varilux-symbols/varilux-x-4d-nasal.png',
  './mark/varilux-symbols/varilux-x-4d-temporal.png',
  './mark/varilux-symbols/varilux-x-design.png',
  './mark/varilux-symbols/varilux-x-fit-nasal.png',
  './mark/varilux-symbols/varilux-x-fit-temporal.png',
  './mark/varilux-symbols/varilux-xr-design.png',
  './mark/varilux-symbols/varilux-xr-track.png',
  './fx/assets/scene-daily.webp',
  './fx/assets/scene-daily.jpg',
  './fx/assets/scene-drive.webp',
  './fx/assets/scene-drive.jpg',
  './lens/assets/scene-daily.webp',
  './lens/assets/scene-daily.jpg',
  './lens/assets/scene-drive.webp',
  './lens/assets/scene-drive.jpg',
  './fx/assets/coat-night.webp',
  './fx/assets/coat-night.jpg',
  './fx/assets/coat-scratch.webp',
  './fx/assets/coat-scratch.jpg',
  './fx/assets/coat-fingerprint.webp',
  './fx/assets/coat-fingerprint.jpg',
  './lens/assets/coat-night.webp',
  './lens/assets/coat-night.jpg',
  './lens/assets/coat-scratch.webp',
  './lens/assets/coat-scratch.jpg',
  './lens/assets/coat-fingerprint.webp',
  './lens/assets/coat-fingerprint.jpg',
  './fx/assets/scene-water.webp',
  './fx/assets/scene-water.jpg',
  './fx/assets/scene-road.webp',
  './fx/assets/scene-road.jpg',
  './fx/assets/scene-car.webp',
  './fx/assets/scene-car.jpg',
  './fx/assets/scene-street.webp',
  './fx/assets/scene-street.jpg',
  './fx/assets/scene-near-far.webp',
  './fx/assets/scene-near-far.jpg',
  './fx/assets/scene-road-sun.webp',
  './fx/assets/scene-indoor.webp',
  './fx/assets/scene-monitor.webp',
  './fx/assets/scene-drive-night.webp',
  './fx/assets/coat-water.webp',
  './fx/assets/coat-water-spread.webp',
  './fx/assets/coat-water-bead.webp',
  './fx/assets/coat-water-mid.webp',
  './fx/assets/eye-lens.webp',
  './fx/assets/glare-water.webp',
  './fx/assets/glare-road.webp',
  './fx/assets/glare-car.webp'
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
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(req, copy)).catch(() => {});
        return res;
      }).catch(() => caches.match(req).then(hit => hit || caches.match(fallbackFor(url))))
    );
    return;
  }
  e.respondWith(
    caches.match(req).then(hit => hit || fetch(req).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(req, copy)).catch(() => {});
      return res;
    }).catch(() => caches.match(fallbackFor(url))))
  );
});
