# 까비오피스 기술 구조 (TECHNICAL)

현재 저장소(`narcionv-dev/kkabi-office`)의 실제 코드에서 확인된 기술 사양만 기록합니다.

---

## 1. 언어 · 프레임워크 · 빌드 방식

- **사용 언어**: HTML5, CSS3, Vanilla JavaScript (ES6+), 인라인 SVG, HTML5 Canvas(`/` 오피스 맵)
- **프레임워크**: 없음 (순수 정적 단일 파일 구조)
- **빌드 방식**: 없음 (`package.json`, 번들러, 트랜스파일러, CSS 전처리기 미사용)
- **주요 라이브러리**: 런타임 JS 라이브러리 의존성 없음 (`/`에서만 Google Fonts `Noto Sans KR` 및 jsDelivr `Galmuri` 웹폰트 CSS 로드)

---

## 2. 파일 구조

```text
kkabi-office/
├── .nojekyll                 # GitHub Pages Jekyll 처리 비활성화
├── README.md                 # 프로젝트 기본 소개
├── robots.txt                # 검색엔진 수집 차단 (/kkabi-office/dinner/, /kkabi-office/contact/)
├── index.html                # 까비 비서실 메인 페이지 (1,280줄)
├── manifest.webmanifest      # PWA 매니페스트(비서실 홈)
├── sw.js                     # 전체 경로 공용 오프라인 캐시 서비스워커 (현재 v118)
├── favicon.svg               # 빨간 'ㄱ' SVG 파비콘
├── icons/                    # PWA PNG 아이콘 4종 (32, 192, 512, maskable-512)
├── fx/
│   ├── index.html            # 환율·계산기·렌즈 견적·체험·설계 (12,339줄대)
│   ├── manifest.webmanifest  # /fx/ 전용 PWA 매니페스트 (start_url "./", scope "/kkabi-office/fx/")
│   └── assets/               # 실사 WebP/JPG 이미지 26개 (scene-*, coat-*, glare-*, eye-lens)
├── lens/
│   ├── index.html            # 초기 렌즈 가이드·환율·계산기 (3,868줄)
│   └── assets/               # 실사 이미지 12개
├── dinner/
│   ├── index.html            # 명동점 저녁식사 체크 (1,356줄, 외부 에셋 없음)
│   └── manifest.webmanifest  # /dinner/ 전용 PWA 매니페스트 (start_url "./", display standalone)
├── contact/
│   ├── index.html            # 콘택트렌즈 도수 변환기 · 매장 판매가 · 제품 사진 · 멀티포컬 피팅 가이드 (미니앱 기반, 외부 요청 없음, v95)
│   ├── manifest.webmanifest  # /contact/ 전용 PWA 매니페스트 (start_url "./", scope "./", theme #0f62fe)
│   └── assets/               # 제품 패키지 사진 WebP 81컷 (v88 PPTX 12컷 + v89 공식·판매처 51컷 + v93 공식 19컷 − v94 오매핑 1 제거, 아쿠아 근시 2P 교체)
├── mark/
│   ├── index.html            # 누진 마크 검색기 — 카메라 확대경·도형 패드·각인 도식·KO/EN/中文
│   ├── markings.js           # window.OPTICIAN_MARKINGS_KR(국내 3,883행) + window.OPTICIAN_MARKINGS(해외 11,093행) + window.OPTICIAN_MARKINGS_OFFICIAL(공식 확인 2,228키), 약 2.1MB
│   ├── dio-official-2026.js  # window.OPTICIAN_DIO_OFFICIAL — DIO 공식 각인마크 신규 216행(123토큰, 위치 미기재, 화면에서만 합침), 28KB
│   ├── price-global-2026.js  # window.OPTICIAN_MARK_GLOBAL_PRICES — 나라별 누진렌즈 가격 1,886건(별도 패널, 기존 price26와 분리), 75KB
│   ├── hoya-amplitude-20260401.js  # 호야 앰플리튜드 카탈로그 16건(화면에서만 합침)
│   ├── hoya-2026-kr.js       # HOYA 2026 소비자 가격표(Ver.20260401) — 국내 신규 각인 45건 + 레이아웃 기준(33~39쪽) + 국내 표기 별칭
│   ├── hoya-2026-price.js    # HOYA 2026 소비자 가격표(39쪽) 클리어 권장소비자가 35묶음 (PR #37)
│   ├── essilor-nikon-2026-kr.js  # 에실로·바리락스·니콘 2026.10 가격표 G2~G6 — 신규 국내 각인 154건 + 2026 권장소비자가 38묶음 + 레이아웃 (PR #37)
│   └── varilux-symbols/      # Varilux 2026 심볼 PNG 25컷
└── AI/                       # AI 협업 공통 문서 폴더
    ├── MASTER.md
    ├── CURRENT_TASK.md
    ├── DESIGN.md
    ├── UX.md
    ├── TECHNICAL.md
    └── CHANGELOG.md
```

---

## 3. 데이터 구조 및 상태 저장

- **서버 DB**: 없음 (모든 데이터는 각 HTML 파일 내 인라인 JS 상수와 브라우저 `localStorage`에 저장)
- **확인된 `localStorage` 키**:
  - `/`: `kkabi.room.v1`
  - `/fx/`: `fx_amount`, `fx_calc_cur`, `fx_calc_history`, `fx_favs`, `fx_fee_pct`, `fx_from`, `fx_rates_cache`, `fx_tab`, `fx_to`, `fx_to_foreign`(v67 추가 — 견적 적용 시 쓸 마지막 외화), `fx_fold_state`(접힌 카드 열림 상태), `fx_thk_state`(렌즈 처방 공통 상태 — 도수·테(A)·DBL·PD·굴절률·Add·BC/bcAuto), `fx_design_state`(v69부터 읽기 전용 — 두께 카드 저장값이 없을 때 1회 이전용), `lens_lang`, `lens_sel`
  - `/lens/`: 위 `/fx/` 키 + `lens_tab`
  - `/dinner/`: 4개 키 — `dinner_sched_v1`(날짜별 근무표 수정값, localStorage), `dinner_members_v1`(멤버 명단, localStorage), `dinner_eat_v1`(날짜별로 뺀 사람 `{이름:0}`, localStorage), `dinner_date_v1`(마지막으로 보던 날짜, v65부터 **localStorage**)
  - `/mark/`: `mark_lang`(KO/EN/中文 선택, v77 추가) 하나뿐 — 검색어·필터는 저장하지 않습니다
  - `/contact/`: 미니앱과 같은 키 — `cl_conv_mode`, `cl_conv_vd`, `cl_conv_highStep`, `cl_conv_rx`(v89 단일 처방 1개 — 이전 `cl_conv_R`/`cl_conv_L`은 첫 저장 때 정리), `cl_conv_history`(localStorage) + `cl_conv_lang`(sessionStorage) + `cl_conv_dominant`(v91 멀티포컬 우위안 `OD`/`OS`/`unknown`)
    - 날짜는 v64까지 `sessionStorage`이었고, v65에서 `localStorage`로 옮기며 기존 값은 1회 이전됩니다.
    - `DEFAULT_MEMBERS`(22명)·`DEFAULT_SCHEDULE`(2026년 12월~2027년 1월)은 코드에 내장된 기본값이며, 저장된 수정값이 있으면 그쪽이 우선합니다.
    - 저장이 실패하면(생활 보호 모드·용량 초과) `localStorage.setItem`이 예외를 던져 상단 경고 배너(`#saveWarn`)와 토스트로 알립니다.

---

## 4. 배포 방식 · 외부 API · 환경 변수

- **배포 방식**: GitHub Pages (`build_type: legacy`, `main` 브랜치 `/` 루트 직접 배포)
  - 라이브 루트 URL: `https://narcionv-dev.github.io/kkabi-office/`
- **외부 API**:
  - `https://open.er-api.com/v6/latest/USD` (`/fx/`, `/lens/` 환율 조회용, 인증 키 불필요)
- **외부 링크**:
  - `https://narcion-spec.github.io/option-pro/single-vision/` (`/fx/` 헤더 단초점 렌즈 숏컷)
- **환경 변수**: 없음 (정적 프론트엔드 전용)

---

## 5. 중요한 기술적 주의사항

1. **단일 서비스워커(`sw.js`) 공유**: `/`, `/fx/`, `/lens/`, `/dinner/`, `/contact/`, `/hub/`, `/mark/`가 최상위 `sw.js` 하나를 공유하므로, 한 페이지를 고치고 `CACHE` 버전을 올리면 전체 캐시가 함께 갱신됩니다. (단, `navigate` 요청은 네트워크 우선 전략 사용, 오프라인 폴백은 요청 경로에 맞는 화면 — `/dinner/` → `./dinner/index.html`, `/contact/` → `./contact/index.html`, `/mark/` → `./mark/index.html`)
   - **등록 위치**: `index.html`(홈)은 `2026-12-13 v67`까지 유일한 등록 지점이었고, `https`에서만 등록했습니다. v67부터(현재 v69) `fx/index.html`도 `<head>`의 manifest 링크와 `../sw.js` 등록(같은 `https` 조건)을 가지므로 **`/fx/`만 열어도** 스코프 `/kkabi-office/` 워커가 설치돼 오프라인·홈화면 설치가 됩니다.
   - **`/mark/`·`/lens/` 모바일 접근성·가독성 UI/UX(v118, 2026-12-27)**: `mark/index.html`·`lens/index.html`만 수정. `/mark/` 44px 터치 타깃(`.lang-btn`·`.nav-btn`·`.copy-btn`·`.q-clear`·`.tg`)·12px 미만 0·`--on-accent` 다크 대비·빈 결과 GitHub 제보 링크·`?q=` URL 동기화, `/lens/` 320px 넘침 0(`≤360 .card padding 12px`, `.lens-table min-width:0`)·`.ltc-idx`/`.grade-steps` `auto-fit minmax(44px,1fr)`·`--on-accent`/`--good-fill`·`.pros-title` 대비. `CACHE` v117 → **v118**(`ASSETS` 루트 셸 5개 유지).
   - **명동점 12·1월 휴무표 최신본 대조(v117, 2026-12-27)**: `dinner/index.html`의 `DEFAULT_SCHEDULE`만 갱신(12월 16·20·21·23·24·25·27·28·29·30일, 1월 1·2·4·5·7·8·9·12·13·14·15·16·17·18·19·20·21·22·23·25·26·27·29일), `CACHE` v116 → **v117**(`ASSETS` 루트 셸 5개 유지)
   - **DIO 공식 각인자료(v115, 2026-12-24)**: `mark/dio-official-2026.js` + `attachDioOfficial()` — 공식 256행 재대조, 기존 38코드(98행) 승격 + 신규 216행(123토큰), OPTIMA DOK/DOM 보류. `CACHE` v114 → **v115**(`ASSETS` 루트 셸 5개 유지, 새 JS는 런타임 캐시).
   - **P0 속도 최적화(v113 → v114)**: `ASSETS`는 **루트 셸 5개**(`./` · `./index.html` · `./manifest.webmanifest` · `./favicon.svg` · `./icons/icon-192.png`, 117,139B)만 install에서 프리캐시합니다. 6개 서브페이지 `/fx/`·`/lens/`·`/dinner/`·`/contact/`·`/hub/`·`/mark/`의 HTML·서브 매니페스트·나머지 아이콘과 `/fx/assets/*`·`/lens/assets/*`·`/contact/assets/*`·`/mark/*.js`·`/mark/varilux-symbols/*`·`/hub/assets/*` 등은 모두 **런타임 캐시**로, 페이지가 실제로 요청할 때(navigate 성공 응답·cache-first 정적 자산) 같은 `CACHE`에 담깁니다. `navigate`는 네트워크 우선이고 성공 시 요청 주소와 짝 주소(`/hub/` ↔ `/hub/index.html`, `altUrlFor()`)를 함께 저장하며, `fallbackFor()` 6경로 오프라인 폴백은 그대로입니다. 첫 방문에는 SW가 아직 페이지를 제어하지 않으므로 `activate`에서 `clients.claim()` 뒤 현재 열린 창의 문서 1건과 그 HTML이 바로 받는 같은 출처 자원(`link rel=manifest|icon|stylesheet|preload`, `script src`, `loading="lazy"`가 아닌 `img src`)만 `cacheOpenClients`·`warmPageAssets`로 담아 '한 번 방문한 페이지는 오프라인에서 열린다'를 유지합니다(lazy 이미지·외부 출처는 담지 않음). 비-navigation 요청이 오프라인에서 캐시에 없으면 HTML 폴백 대신 `Response.error()`를 돌려줍니다. 그래서 오프라인에서 이미지를 보려면 해당 탭·페이지를 온라인에서 한 번 열어 둔 적이 있어야 하고, 한 번도 방문하지 않은 서브페이지는 오프라인에서 열리지 않습니다. 새 페이지를 추가할 때는 `fallbackFor()`에 경로만 정규식으로 넣으면 되고 `ASSETS`는 늘리지 않습니다(루트 셸 5개 유지).
2. **환율 상태와 표시 규칙 (`/fx/`)**: `rateSource`는 `null`(로딩) · `live` · `cached` · `unavailable` 네 값입니다.
   - `rates = { USD:1, KRW:1415, … }`의 하드코딩 값은 `FALLBACK_RATES`(참고용)로만 두고, `unavailable`일 때 이 값으로 환산하지 않습니다(결과 `—`, `ratePill` = `환율 없음`).
   - `cached`는 `localStorage.fx_rates_cache`의 `ts`를 저장 시각으로 보여 주고 계산은 계속합니다.
   - 응답이 200이어도 `result !== "success"`, `rates.KRW`가 `null`/`0`/음수/NaN, 8초 `AbortController` 타임아웃이면 실패(`unavailable`)입니다.
   - 견적 적용 버튼(`#lensApplyBtn`)은 `unavailable`이면 `disabled`이고, 적용 시 받는 통화가 `KRW`면 `fx_to_foreign`(기본 `USD`)으로 바꿔 `KRW→KRW` 1:1 계산을 막습니다.
3. **계산기 `%` 의미 (`/fx/` `tokenizeCalc`·`evaluateCalc`)**: 숫자 토큰이 `pct` 플래그를 갖습니다. `+`/`-`의 오른쪽 피연산자가 `pct`면 `a ± a·b/100`, `*`/`/`면 `b/100`으로 계산합니다. (예: `200+10%`=220, `200000×10%`=20000, `200000÷10%`=2000000)
4. **설계·두께·도수모드의 공통 처방(v69 Task D)**: `dsnState`(설계 탭)·도수 모드·두께 카드·커브 카드가 **`fx_thk_state` 한 벌**을 읽고 씁니다. 설계 탭에서 Sph·Cyl·Axis·Add·테(A)·DBL·PD·굴절률·BC를 바꾸면 `dsnCommit()`→`thkSave()`→`thkRender()`(rAF 1회)로 두께 카드·도수 모드가 같은 프레임에 갱신되고, 반대 방향(두께 카드·도수 모드·커브 카드 입력)도 `thkRender()`가 도수 모드를 다시 그립니다(도수 모드가 원인일 때는 `thkRxLock`으로 애니메이션 보존). 예전 설계 탭 전용 저장값 `fx_design_state`는 두께 카드 저장값이 없을 때 한 번만 이어받는 마이그레이션 전용이고, 키 이름·스키마는 그대로입니다. 기본 처방은 세 화면 공통 **1.56 / Sph −10.00 / Add +2.00 / 테(A) 50 / DBL 18 / PD 64 / BC 자동 0.50**이며, Add는 가장자리 두께(`thkEdgeOf()`)에 더하지 않고 설계 탭의 **설계 보정**(`0.55·sag(Add, rT)`, 기본 +0.7mm)으로만 계산합니다. 두께 표시는 두께 비교 탭 `예상 가장자리 두께 7.6mm` / 설계 탭 `기본 예상 두께 7.6mm + 설계 보정 +0.7mm = 설계 기준 두께 8.3mm`로 나뉩니다.
5. **공개 저장소 보안**: 저장소가 Public이므로 개인 실명·전화번호·주소·API 시크릿을 절대 코드에 포함하지 않습니다.
6. **GitHub App 권한 제약**: Pickle의 GitHub 연동 앱에는 `.github/workflows/*.yml` 푸시(`workflows`) 권한이 없습니다. 추후 GitHub Actions 워크플로우를 추가할 때는 GitHub 웹 편집기나 저장소 소유자 계정으로 직접 커밋해야 합니다.
7. **대용량 인라인 파일 주의**: `fx/index.html`이 약 12,300줄대(약 710KB)이므로 수정 시 정확한 구간 탐색과 문법 검증(JS 파싱·콘솔 에러 0건 확인)이 필수입니다.
8. **`/dinner/`·`/contact/` 검색엔진 차단**: `dinner/index.html`의 `<meta name="robots" content="noindex, nofollow, noarchive">`와 루트 `robots.txt`(`Disallow: /kkabi-office/dinner/`)로 색인을 막습니다. 직원 실명·휴무표가 공개 저장소·공개 URL에 들어 있으므로 이 두 줄을 지우지 않습니다. `contact/index.html`도 `<meta name="robots" content="noindex, nofollow">`와 `robots.txt`(`Disallow: /kkabi-office/contact/`·`/contact/`)로 색인을 막습니다.
   - **`/contact/` 제품 사진(v89 · v93 · v94)**: `LINE_PHOTO` 맵이 제품 라인 id → `assets/*.webp` **81장**을 1:1로 잇습니다 — v88 PPTX 12컷(CooperVision 6·Alcon 6) + v89에서 공식 브랜드 사이트(acuvue.co.kr 11·coopervision.co.kr 3·myalcon.com 5)와 공식 판매처(다비치마켓·렌즈오더·렌즈링크·렌즈고고)에서 받아 WebP(품질 80·최대 800px)로 줄인 51컷 + **v93에서 무사진 22라인 중 19라인에 공식 패키지 사진 추가**(바슈롬 5: `bauschlomb.co.kr` 레이셀 데일리·레이셀 먼슬리·옵티마FW·울트라 원데이 멀티포컬·울트라 멀티포컬 / 인터로조 7: `clalen.com` 클라렌 O2O2·제즈블랙·랩소디·소울브라운·수지그레이·헤일로 토릭·O2O2 토릭 / 다비치렌즈 7: `davichmarket.com` 아쿠아·아쿠아 난시·데이어리·러블리믹스·디어비·뉴스타리·아쿠아루틴, 모두 800×800 WebP 품질 80). v94(다비치마켓 재확인)에서 `davich:Aqua Spherical`의 오매핑(아쿠아 클리어 난시 30P)을 공식 `아쿠아 투명렌즈 근시 (2P)`(`G2303241630_9861`) 상세의 `AQUA 1MONTH·2PCS` 박스(`davich-aqua-spherical-2p.webp`)로 교체하고, `davich:Palette / Lovely Mix`의 오매핑(러블리믹스 클리어 30P)을 제거했습니다. 커버리지 **81/85 라인**(구면 50·토릭 20·멀티포컬 11), 가격표 114행 중 **110행**. 사진이 없는 **4개 라인**(구면 4: 다비치렌즈 미라클/러블리·팔레트/러블리믹스·레브/듀우이·로시디/디어데이)·가격표 4행은 v91부터 같은 16:9 `.prod-photo` / 58×46 `.pi-thumb` 박스에 점선 플레이스홀더(`.ph` + 렌즈 SVG + `사진 없음`/`No photo`)를 그려 정렬을 맞춥니다(이미지 `onerror` 시에도 박스를 지우지 않고 `.imgfail` 플레이스홀더로 대체). 새 사진을 넣을 때는 `contact/assets/`·`mini-apps/contact-lens-converter/assets/` 두 곳에 파일을 두고 `LINE_PHOTO`·`LINE_PHOTO_META`에 추가한 뒤 `sw.js` 버전과 `ASSETS`를 갱신합니다. v95부터 `LINE_PHOTO_META`(81장)가 사진마다 `file`·`src`(출처 URL)·`checked`(확인일 `2026-12-18`)·`kind`(official 64·retail 5·pptx 12)를 기록해 교체·삭제 요청을 추적합니다.
   - **`/contact/` 매장 상담 UX·멀티포컬 추천(v91)**: `#simpleModeBtn` → `body.simple`(+`requestFullscreen()`)으로 내비·설정·입력·메모/기록·각주·적합 배지/규격·가격표 검색/유형 탭·멀티포컬 가이드를 숨기고 도수·사진·제품명·가격·1알 단가만 크게 표시(`#regNotice` 규제 안내는 유지). `#quickFilters`는 사이클(`state.cyc`: `all`/`1DAY`/`SHORT`=`2WEEK`+`WEEKLY`/`1MONTH`)와 유형(`state.mode`·`state.cat` 동기화) 칩. 카드/팩 행/가격표 행 클릭 → `state.selected` → `#selectedOut` + `요약 복사`(`#copySummaryBtn`: `[도수]`, 멀티포컬 `[가입도]`, `[제품]` 텍스트를 클립보드 복사, 실패 시 textarea fallback). 멀티포컬 모드 `#mfGuide`는 우위안(`state.dominant`, `cl_conv_dominant`)과 `MF_GUIDE`(아큐브·알콘·쿠퍼비전·바슈롬 공개 피팅 가이드 요약)로 4사 추천 카드·트러블슈팅을 그립니다(ADD 미입력/ +2.50D 초과 경고).
   - **`/contact/` 빈 데이터 채움(v95 · PR #43)**: 2026-12-18 `콘택트렌즈_빈데이터_채움표` 시트1 `규격 빈칸 47라인`으로 `LINES.spec`을 43라인(ACUVUE 9·쿠퍼비전 5·알콘 7·바슈롬 14·인터로조 8) 채웠습니다 — `minSph`·`maxSph`·`cyls`·`bc`·`dia`·`noteKo`·`noteEn`·`src`·`srcType`(official/retail/mixed)·`checked`. 다비치렌즈 4라인(`davich:Miracle / Lovely`·`Palette / Lovely Mix`·`Reve / Dewy`·`Rosy D / Dear Day`)은 SPH·BC·DIA 미확인으로 `spec: null` 유지(플레이스홀더), 기존 다비치 20라인 스펙 유지. 시트2 `개수·주기만 빈칸`으로 `ITEMS.pcs` 17건(`LINES.packs[].pcs` 포함 · `alcon:PRECISION7` 근시·난시는 공식 12P/27P 중 대표 12P)과 `LINES.cyc`/`ITEMS.cyc` 29라인(37행 — 1DAY·3DAY·1MONTH, `STR.cyc`에 `3DAY` 라벨 추가, `davich:Selene`은 공식 기준 3DAY)을 채웠습니다. 멀티포컬 가이드는 `MF_GUIDE.<brand>.source`(공개 피팅 가이드 URL·명칭)를 카드의 `.mf-src` 링크로 표시하고 `#mfGuide .mf-consult`(`mfConsult` KO/EN)로 "최종 처방·피팅은 매장 상담으로 연결" 안내를 추가했습니다.
   - **`/contact/` 다비치렌즈 스펙(v94 · PR #42)**: `davichmarket.com` 제품 상세 속성(착용주기·개수·G.DIA·DIA·도수범위·BC·소재·수분함유량)으로 다비치렌즈 20개 라인의 `LINES.spec`(`minSph`·`maxSph`·`cyls`·`bc`·`dia`·`noteKo`·`noteEn`)을 채웠습니다 — Air Routine(-10~-1 · BC 8.7 · DIA 14.2 · MPC+HEMA 60%), Aqua(-10~-0.5 · 8.7 · 14.2 · SH 45%), Aqua Spherical(1MONTH 2P · -8~-0.5 · 8.7 · 14.2 · SH 40%), Aqua Toric(30P 3DAY 8.7/14.2 + 2P 1MONTH 8.6/14.0 · CYL -0.75~-2.25), Balancy(-10~-0.5 · 8.7 · 14.2 · MPC+SH 53%), Belle / Like You(1DAY 20P · G.DIA 13.2 · BC 8.6/8.7), Cloud(-10~-0.5 · 8.7 · 14.2 · SH 45%), Diary(3DAY 20P · G.DIA 13.3 · 8.6 · 14.2 · SH 42%), Doublelic Mix(러블리믹스 3DAY 30P · -10~-1 · 8.6 · 14.0 · SH 42%), Forea Fixing 1-Day(1DAY 10P · G.DIA 13.2), Grace / Dear B(1DAY 30P · G.DIA 13.0), Merci / Scotch(3DAY 10P · G.DIA 13.1/13.0 · 8.6 · 14.2), Mute / New Rich(3DAY 10P · G.DIA 13.3 · 8.6 · 14.0), New Miracle / Dolce Ring(3DAY 20P · G.DIA 13.2~13.3), New Starry / Aurora(3DAY 20P · G.DIA 13.1/13.2), Pure Ring / Objet(퓨어링 1MONTH 2P 13.0 / 오브제 1DAY 30P 13.2), Routine(-8~-0.5 · 8.7 · 14.2 · MPC+SH 53%), Selene(3DAY 20P · G.DIA 13.8 · 8.6 · 14.2 · MPC+SH 45%), Wooju(1DAY 30P · G.DIA 13.3), Air Routine Toric(1DAY 30P · CYL -0.75~-1.75). `Miracle / Lovely`·`Palette / Lovely Mix`·`Reve / Dewy`·`Rosy D / Dear Day` 4라인은 현재 `davichmarket.com`에 판매 페이지가 없어 `spec: null`·플레이스홀더를 유지합니다. `LINES.cyc`는 변경하지 않았습니다.
   - **`/contact/` 매장 가격표 기준 이름·가격(v92 · PR #40)**: 2026-12-18 매장 가격표 사진(`work/contact-sheet-upright.jpg`, 114행) 전수 대조 결과로 `LINES.ko`·`ITEMS.ko`를 매장 표기로 맞췄습니다(`아큐브 NEW 디파인`, `알콘 T30 근시용(한달)`, `알콘 프리시전7 근시(일주일)`, `바슈롬 소프렌`, `다비치렌즈 로시디 / 디어데이` 등 85라인 — 브랜드 접두 유지, 팩 수량은 기존 `30p`/`6p`/`2팩` 자동 표시). `bl:SofLens` 30p 가격 43,000 → **37,000원**. 이전 표기·다비치 PB 시리즈명(원더투명·뜨레뷰 1일/3일 투명·컬러·3주/1달 등)은 `LINE_ALIAS`(라인 id → 별칭 문자열)로 가격표 검색 haystack에만 추가합니다. `id`·`en`·`LINE_PHOTO` 키는 불변(63장). `.pill-bar` 클릭 시 `state.view === "pricelist"`면 `renderPriceList()`·`applySelectionClasses()`를 다시 호출하고, `[hidden]{display:none !important}`로 `hidden` 속성이 `.rec-grid`/`.price-list`/`.price-controls`의 `display`에 덮어쓰이지 않게 했습니다.
9. **`/mark/` 데이터·카메라 (v87, 2026-12-17 PR #38 — 카드 판매가 단일 표시 정리)**:
   - `mark/markings.js` 는 세 전역을 그대로 씁니다 — `window.OPTICIAN_MARKINGS_KR = {b:[21개 제조사], n:[302개 제품명], r:[[제조사idx, 제품명idx, 굴절률, 소비자가, 누진대, 누진마크], …3,883행]}`, `window.OPTICIAN_MARKINGS = [{b,n,ns[],tx,tp,i,m,f,ax?,src?,img?,pu?}, …11,093]`, `window.OPTICIAN_MARKINGS_OFFICIAL = {키: 근거}`(2,228키). 국내 행의 누진대가 `-` 면 자료에 값이 없다는 표기이므로 화면에는 `미기재`로 보입니다(값을 지우거나 0으로 바꾸지 않음).
   - 국내 3,883행은 2026-12-15 재수신 엑셀 `누진마크 전체` 6열(제조사·제품명·굴절률·소비자가·누진대·누진마크) 원문 그대로이며, 엑셀에 MFH·피팅 크로스·도식 열은 없습니다. MFH 값은 해외 행의 `f` 필드에서 옵니다. 해외 11,093행 = Clic-Optic 5,420 · Grez Optic 4,340 · EPIC 2026 555 · **ABDO 2020 250** · **SEIKO JP spec 118** · **ABDO 2018 165(CZV 48 포함)** · OptoGrid 97 · Varilux 2026 20 · EPIC 2020 잔존 3 · ZEISS KR 2026 37 · e-PANOVIS 2026 45 · JIC VISION 2022 43 (Clic-Optic↔Grez 같은 제품 8건 접음).
   - 화면(`buildAll()` + `attachHoyaCatalog()` + `attachHoya2026()` + `attachEssilorNikon2026()` + `attachDioOfficial()`)은 호야 앰플리튜드 카탈로그 16건(`mark/hoya-amplitude-20260401.js`), HOYA 2026 가격표 국내 신규 45건(`mark/hoya-2026-kr.js`), 에실로·바리락스·니콘 2026 국내 신규 154건(`mark/essilor-nikon-2026-kr.js`), DIO 공식 각인마크 신규 216건(`mark/dio-official-2026.js` · `posUnknown`)까지 합쳐 **15,407건**(국내 4,314 + 해외 11,093)을 만들고, 제조사 칩은 국내·해외 짝 9쌍을 화면에서만 묶어 **100개(+제조사 미상 8건)** 입니다. 별도 모듈 `mark/price-global-2026.js`(1,886건)는 `#gpricePanel` 패널에서만 보여 주며 기존 `price`·`price26`를 건드리지 않습니다.
   - 검증 배지는 `mark/index.html` 의 `OFFICIAL_VERIFIED`(`OPTICIAN_MARKINGS_OFFICIAL` 로드)에 `출처|제조사|제품명|비측각인(ns[0])` 키가 있을 때만 `공식 확인`으로 바뀝니다 — 공식 자료 12종(Varilux 2026 20 · EPIC 2026 555 · EPIC 2020 잔존 3 · ABDO 2020 250 · SEIKO JP spec 118 · ABDO 2018 165(CZV 48 포함) · HOYA Centration Chart Book 2023 69 · **HOYA 2026 소비자 가격표 504** · **에실로·바리락스·니콘 2026 소비자가격표 251** · Shamir SHA-REF-MAR-032725 PDF 138 · KODAK Semi-Visible Marks PDF 11 · DIO 공식 각인마크 314 + 기존 2차 DB 승격 226) **2,624건**만 승격합니다. `STATS.ev`는 **검증된 행 수** 기준입니다(PR #53부터 — 같은 근거 키를 여러 굴절률 행이 공유해도 행마다 셈: ABDO 2020 250 · ABDO 2018 165 · SEIKO JP spec 118 · EPIC 2026 555 · EPIC 2020 3 · HOYA 2026 소비자 가격표 504 · 에실로·니콘 2026 251 · Shamir 138 · KODAK 11 · HOYA Centration 69 · Varilux 2026 20).
   - **PR #36 승격 방식**: 2차 DB 행이라도 제조사가 공식 문서에 인쇄한 각인과 정확히 일치하면 근거값을 남기고 승격합니다(PR #35부터의 운영 규칙 — HOYA Centration Chart 69건이 첫 사례). 이번 504건 = 해외 행 427(마이셀프 30+30 · 라이프스타일4 90 · 워크스타일3 5 · 워크스타일 비즈니스 5 · 워크스마트 5 · 슈퍼리더 4 · 싱크3 프로 5 · 누릭스 V+ 5 · 언루트 4 · 앰플리튜드 12 등) + 국내 원문 행 32(발란시스 KR 8 · 라이프스타일 발란시스 8 · 언루트 4 · 앰플리튜드 12) + 신규 45. 제품명·각인 자리숫자(7/5/3/1L)·굴절률이 어긋나는 행은 넣지 않습니다(승격 스크립트가 mismatch로 제외).
   - 데이터 재생성은 `work/kkabi-mark-v5/build_markings_v5.py`(국내 리터럴 무변경 · Clic-Optic 5,420건 반영 · `brand_norm()` 정규화 · 중복 접기). 공식 확인 승격 키는 `work/kkabi-mark-v6/build_promotion.py`·`apply_patch.py`(PR #35)와 `work/hoya2026/build.py`(PR #36 — 2026 가격표 260키 + 45행, `--apply`로 `markings.js`·`hoya-2026-kr.js` 생성)로 만듭니다. 새 키는 반드시 `ns` 전체가 아니라 첫 번째 비측각인 `ns[0]`을 씁니다.
   - **레이아웃 패널**(`#layoutPanel`, 2026 가격표 33~39쪽): 누진대별 EP 기준 상·하부림 최소 조건(16mm 12/20 · 15mm 12/19 · 14mm 12/18 · 13mm 12/17 · 12mm 11/15 · 11mm 11/14), 워크스타일3 18~24mm(F·N·최소 EP 높이·최소 B), 제품별 EP 조건(워크스타일 비즈니스·워크스마트 400 12/18 · 슈퍼리더 18/10 · 싱크3·누릭스 V+·비쥬프로 10/16), 가입도 코드(0.75D 07 ~ 3.50D 35 · F/B/W · 1.75D F=17F · +2.00=200), 디자인 타입(마이셀프 프로파일 M/A/S/D/E · 라이프스타일4 I/U/O), 각인 위치(제품마크 이측 · 가입도 비측 · 숨김마크 음각 · 프리즘점 EP 4mm 아래). 표는 `hoya-2026-kr.js`의 `layout`에서 그리고 HTML에 숫자를 복제하지 않습니다.
   - **PR #37 (v86)**: `mark/essilor-nikon-2026-kr.js` — 에실로코리아 2026년 10월 가격표 G2~G4(p62~64)에서 기존 데이터에 없는 국내 각인 154건(에실로 72: 바리락스 XR/피지오 익스텐시/아이젠/이머시아, 니콘 82: Z 5시리즈/LOHAS 홈/홈&오피스 프로/솔테스 와이드 프로)을 `kind:'k'` 카드로 추가. 같은 제품·마크·누진대·이측표기 조합이 이미 있으면 건너뜁니다. 기존 국내 행 97건(에실로 46·니콘 51)은 공식 확인으로 승격(키 68). 니콘 퍼스트·엔트리는 PDF `Π` 표기, 국내 원문 `N` 표기라 원문 유지 + `Π10` 검색 별칭. PR #36이 잘못 적은 호야 1.55/1.50 비쥬프로 마크 4행(E11 등 → **E1L**·E1i1L·E21L·E2i1L)도 정정.
   - **2026 권장소비자가 `price26`**: `essilor-nikon-2026-kr.js`의 `prices` 38묶음 + `hoya-2026-price.js`의 `prices` 35묶음을 이름·굴절률·마크(스텔리파이 단초점)·페이지로 매칭해 카드 727건(에실로 118·니콘 133·호야 476 = 국내 69 + 해외 Grez 호야 407)에 붙입니다. 굴절률은 `1.59(PC)` 같은 접미 표기도 허용합니다. 카드에는 `2026 권장소비자가` spec 행과 `.p26` 근거 줄(PDF·쪽·코팅 기준)이 붙습니다. 호야 앰플리튜드 카탈로그 카드(이미 `catalogPrices`)는 중복하지 않습니다. **PR #38 판매가 단일 표시**: `card()`는 `price`(기존 자료 `it.price`) 행을 `!p26 && !it.catalogPrices`일 때만 출력합니다 — 2026 판매가나 카탈로그 가격이 있는 카드 125건(2026 겹침 121 + 앰플리튜드 이력 4)은 최신 가격 1개만 보이고, 값은 데이터에 그대로 남습니다. i18n `legacyPrice` 키는 3언어 모두 제거했고 카드 가격 라벨은 `specPrice`·`price26`·`catalogPrice` 셋뿐입니다. **공급가·원가·할인가는 데이터에 없습니다.**
   - **에실로·바리락스·니콘 2026 레이아웃 패널** `#enLayoutPanel`(KO/EN/中文) — G2 바리락스 11제품·G3 아이젠/리버티/이머시아 9제품·G4 니콘 14제품 사양표(굴절률·기본 코팅·음각마크 코쪽/귀쪽 또는 귀쪽/코쪽·도수범위·가입도·누진대) + G6 솔테스 처방 가이드. 숫자·행은 모듈 `layout`에서만 그립니다.
   - 카드는 근거가 이 PDF인 항목에만 `.h26` 블록을 붙입니다 — 국내 표기 별칭 · 누진대별 또는 제품별 최소 조건 · 디자인 타입. 신규 45행은 도식에서 제품마크를 **이측**, ★타입·가입도를 비측에 둡니다(국내 원문 행이 제품마크를 비측에 두는 기존 규칙과 다름).
   - **PR #44 (2026-12-19, `sw.js` v96 병합 범프)**: EPIC 현행판 반영 + OptoGrid 251건 재대조 — `mark/markings.js` 해외 10,547 → **10,640행**(EPIC 2020 465행 → EPIC 2026 555행[현행판 190쪽·2026-12-04·574항목, 고유 제품 555건] + EPIC 2020 잔존 3행), `OPTICIAN_MARKINGS_OFFICIAL` **1,442키**, 총 14,738건·공식 확인 1,763건(PDF 10종)·제조사 95개(+미상 8). EPIC 2026 행은 `ns` 빈 값 유지(원문 각인은 그림뿐), MFH 다중값 `' / '`(50행)·소수(16.5·13.5) 보존, 재질 반복 제거, `tp`에 `PAL Design on Front and Back side` 19건. OptoGrid 90행 중 누진대 2값 10행 `corr` 보정(`12 / 14`·`13 / 15`). 검증 `work/mark-pr44/verify.py`(166검사·실패 0). `sw.js`는 `feat/contact-fill-specs` 충돌 방지로 무변경 — 병합 시 v95 범프 필요.
   - **PR #53 (2026-12-21, `sw.js` v103)**: SEIKO JP spec 118행(`pu:true` → 카드 `제품마크 … · 위치 미기재`) + CZV 48행(ABDO 2018 p.342 · 신규 브랜드) — 해외 10,806행 · 1,599키 · 14,904건 · 공식 확인 1,929건 · 제조사 96개. `STATS.ev`를 검증 행 수 기준으로, `dataNote`를 `공식 자료 {pdfs}종`으로 바꿈.
   - **DIO 공식 각인자료 (2026-12-24, `sw.js` v115)**: 디오 공식 사이트 각인 찾기 `data.xlsx`(256행·163토큰)를 최신 `main`(15,191건)과 재대조 — 기존 국내 디오 코드 40겹침 중 38토큰(98행) 승격(`|디오|제품명|각인` 키 38, 근거 `DIO 공식 각인마크 (2026-12-24)`), OPTIMA `DOK`·`DOM` 2토큰(8행)은 굴절률 표기 충돌(mid-index·1.60 vs 1.60·1.50)로 보류, 신규 216행(123토큰)은 `mark/dio-official-2026.js` 모듈 · `posUnknown` · 가격 없음. 교차브랜드 21행/15토큰(`AG`·`AT`·`INM` 신규 포함)은 타 브랜드 보존. → 국내 4,314행 · 2,228키 · **15,407건** · 공식 확인 **2,624건** · 확인 필요 12,783건 · 제조사 **100개**. `verify_data.py` 52/52 · `verify_play.py` 110/110.
   - **PR #55 (2026-12-21, `sw.js` v104)**: `work/mark-global-research/` ABDO 2020·2018 전사 — 신규 263행(공식 155: HOYA 62·NIKON 32·Signet Armorlite 43·Younger Optics 18 + 확인 필요 108) + 기존 2차 DB 승격 222키(226행) → 해외 11,069행 · 1,974키 · **15,167건** · 공식 확인 **2,310건** · 확인 필요 12,857건 · 제조사 **97개**(`다비치PB`). 별도 모듈 `mark/price-global-2026.js`(1,886건) + `#gpricePanel` 패널. `GP`/`renderGlobalPrices()` L1128~1157.
   - **PR #56 (2026-12-22, `sw.js` v105)**: JIC VISION 2022 누락후보 xlsx에서 미수록 21행(확인 필요 — 팔콘 4·에실로디벨럭스 4·으뜸 9·니덱 2·토카이 1·니콘단종제품 1) 추가. `s:"JIC VISION 2022"`(JIC VISION 2022-05-24, 3차 자료), `OPTICIAN_MARKINGS_OFFICIAL` 키 추가 0 → 해외 11,090행 · **15,188건** · 공식 확인 2,310건 · 확인 필요 12,878건 · 제조사 **100개**.
   - **OptoGrid 97건 재대조 후보 3행 (2026-12-23, `sw.js` v111)**: OptoGrid 미일치 후보 97행(설계 31종)을 PR #56 병합 후 `main`에서 전수 재대조 — 94행은 이미 존재(ABDO 2018 PDF 공식 확인 91행 · OptoGrid `SPU53`/`SI353`/`DI353` 확인 필요 3행), 미수록 3행만 `확인 필요`로 추가(Kodak Precise Digital `KPD` · Kodak Unique HD `KU HD` · Kodak Easy `KEY`, `s:"OptoGrid"`, OFFICIAL 키 추가 0 → 해외 11,093행 · **15,191건** · 공식 확인 2,310건 · 확인 필요 12,881건 · 제조사 **100개**).
   - 카메라는 `getUserMedia({video:{facingMode:{ideal:'environment'}}})` 로만 열고 영상을 서버로 보내지 않으며 저장하지 않습니다. 접기·`pagehide`·`beforeunload`·`visibilitychange=hidden` 에서 `track.stop()`으로 해제하고, 기기에 `zoom`·`torch` 능력이 없으면 각각 CSS `scale`·버튼 비활성으로 대체합니다.
10. **`/fx/` 어린이 근시억제 카드 실데이터 (v83, 2026-12-17)**:
   - 카드는 `#myopiaCard`(`data-fold="myopia"`, 체험 탭). 계획서·문의의 `#tryMyopiaCard`는 이 카드를 가리키는 옛 표현이며 id는 바꾸지 않았습니다.
   - `4 · 대표 근시억제 렌즈 비교` 영역(`.myo-brands` ≥860px 2열 · 모바일 1열)에 **HOYA 마이오스마트(D.I.M.S.)** 와 **에실로 스텔리스트(H.A.L.T.)** 를 같은 구조(요약 칩 → 구조 도해 SVG → 제품/소재 → 도수 범위 → 허가·임상 근거 → 출처)로 나란히 둡니다.
   - 마이오스마트: 4종 가격(52만/57만 원) · 클리어 존 Ø9.4 mm · D.I.M.S. 존 Ø33 mm(+3.50 D) · 클리어 최대 −13.00D / 선케어 최대 −10.00D · 수허 21-265호 · `US 2017/0131567 A1` · 8년 임상(IMC 2024) · 97% · 1천만 장+. 출처는 한국호야렌즈 『마이오스마트 가격표 시안 R3』 PDF(소비자 권장가).
   - 스텔리스트: Rx 52만 원 · PC · Crizal Rock(Blue-violet 400~455nm 보호) · 중심 선명 영역 Ø9 mm · H.A.L.T. 존 Ø57.1 mm(마이크로렌즈 1,021개·11링) · 최대 −12.00D · 미국 FDA 승인 · 식약처 임상자료 심사 완료(`조협-2026-19-053`) · 2년 평균 71% 억제. 출처는 에실로코리아 『2026년 10월 소비자가격표』 PDF.
   - 기존 시뮬레이션(단면 `myoSecSvg` · 시야 `myoView` · 6년 진행 `myoChart`)은 유지. `myoAdd` 기본값은 3.5(D.I.M.S. 실측 +3.50D), `myoRingsMarkup()`은 클리어 존 r13.2 / D.I.M.S. 존 r46 비율(9.4/33)로 그립니다. 모든 문구는 myo i18n 키 3언어(KO/EN/中文)이며 `work/fx-myopia-verify.py`로 390×844·1440×900 검증합니다.
