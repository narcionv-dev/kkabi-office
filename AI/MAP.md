# kkabi-office MAP — 1장 구조 지도

무빌드 정적 사이트(HTML+CSS+Vanilla JS, 인라인 단일 파일). GitHub Pages `main` 루트 자동 배포.
라이브: https://narcionv-dev.github.io/kkabi-office/ · 이 파일은 **길찾기 색인만** 담는다(규칙은 `AI/MASTER.md`, 상세는 `AI/TECHNICAL.md`).

## AI 문서 역할 (기존 문서와 겹치지 않게)
- `AI/MASTER.md` 목적·기능 기준·역할·보호 규칙 · `AI/CURRENT_TASK.md` 현재 지시/결과 · `AI/CHANGELOG.md` 변경 이력
- `AI/TECHNICAL.md` 기술 사양·localStorage 키·주의사항 · `AI/DESIGN.md` 시각 톤 · `AI/UX.md` UX 원칙 · `AI/MARK_COLLECTION.md` 누진 마크 수집 기준

## 디렉토리 · 핵심 파일 (줄 수는 2026-12-21 기준)
| 파일 | 줄 | 역할 |
| --- | --- | --- |
| `index.html` | 1,280 | 까비 비서실 홈 — 4개 방 픽셀 맵(canvas)·까비 이동·루틴 카운트다운·메모 |
| `fx/index.html` | 14,497 | 환율·일반 계산기·렌즈 견적·체험·렌즈 설계 5탭 (KO/EN/中文) · `<img>` 34장 `loading="lazy"` · `details.ux-more` 접기 9개(2026-12-24 1단계 순수 UX) |
| `lens/index.html` | 4,152 | `/fx/` 초기·호환 버전(렌즈·환율·계산 3탭) |
| `mark/index.html` | 2,228 | 누진 마크 검색기(카메라 확대경·도형 패드·각인 도식·필터·나라별 가격 패널) |
| `mark/markings.js` | ~2.1MB | 각인 DB 전역 `OPTICIAN_MARKINGS(_KR/_OFFICIAL)` — SEIKO JP spec 118 · CZV 48 · ABDO 전사 155 · JIC VISION 2022 43 · OptoGrid 후보 3 · DIO 공식 키 포함 (해외 11,093행 · 공식 키 2,228) |
| `mark/price-global-2026.js` | 75KB | 나라별 누진렌즈 가격 1,886건 — 별도 전역 `OPTICIAN_MARK_GLOBAL_PRICES`(기존 price26와 분리) |
| `mark/hoya-*.js`, `essilor-nikon-2026-kr.js`, `dio-official-2026.js` | | 2026 가격표·국내 각인·레이아웃·DIO 공식 각인 216행(화면에서만 합침) |
| `dinner/index.html` | 1,668 | 명동점 날짜별 출근·휴무 기반 저녁식사 인원 체크 (2026-12~2027-01 휴무표 2027-01-01 최신본 대조 · 기본 명단 22명) |
| `contact/index.html` | 2,835 | 콘택트렌즈 도수 변환·매장 판매가·제품 사진·멀티포컬 가이드 |
| `hub/index.html` | 2,416 | 안경원 통합 허브 — 상단 5칸 카드(누진·단초점·CL·Rx·화면 복제) → 선택 시 아래 사이트 정보 패널·바로가기 (KO/EN/中文, 라이트/다크, `#progressive`/`#single`/`#cl`/`#rx`/`#display`, 스크롤 시 탭 보드 sticky, 760px+ 벤토 카드, `hub/assets/display-clone/` 다운로드·명령 복사·단축키 안내) |
| `sw.js` | 169 | 7경로 공용 서비스워커. `CACHE = 'kkabi-office-v119'` — `ASSETS` 루트 셸 5개 프리캐시 + 서브페이지 HTML·같은 출처 정적 자산은 런타임 캐시(첫 방문 활성화 시 현재 문서 포함) (L2) |
| `robots.txt` · `manifest.webmanifest` · `icons/` · `favicon.svg` | | PWA·검색 색인 차단 |

## 주요 화면 · 심볼 위치
**`/` index.html** — `ROOMS` L349 · `ROUTINES` L408 · `seoulNow()` L419 · 픽셀 맵 `draw*` L527~772 · `drawKkabi()` L832 · `goToRoom()` L938 · `updateKkabi()` L956 · `renderPanel()` L1063 · `updateClock()` L1133 · 메모 `MEMO_KEY='kkabi.memo.v1'` L1175
**`/fx/` fx/index.html** — 탭 버튼 `data-tab="fx|calc|lens|try|design"` L3784~3788 · 패널 `#panelFx` L3792 / `#panelCalc` L3868 / `#panelLens` L3930 / `#panelTry` L4223 / `#panelDesign` L5435 · `I18N` L5682 · `t()` L6215 · 환율 `applyData()` L6552 · `recalculate()` L6420 · 계산기 `tokenizeCalc()` L6790 / `evaluateCalc()` L6826 · `switchTab()` L6722 · 숏컷 `#svShortcut` L3776 · `#mkShortcut` L3777 · CSS 섹션 코팅 L1285 · 체험 L2250 · 유해광선 L3225 · 1단계 순수 UX CSS L3633~ · `details.ux-more`(디자인 `#dsnBasis` L5532 · 시야 카고 `viewer-more` · 계산기 `calc-more` · 체험 `try-more` 6개)
**`/lens/` lens/index.html** — `#panelFx` L1068 · `#panelCalc` L1139 · `#panelLens` L1196
**`/mark/` mark/index.html** — 데이터 `<script>` 로드 L450~456 · `attachDioOfficial()` L947 · `buildAll()` L967 · `var GP` L1075 · `gpSkeleton()` L1155 · `renderGlobalPrices()` L1184 · `indexTokens` L~1057 · `matches()` L1491 · `runSearch()` L1520 · `diagram()` L1557 · `card()` L1677 · `renderPad()` L1806 · 카메라 `camStop()` L1903 / `camStart()` L1962 · `renderLayout()` L2053 · `renderEnLayout()` L2119 · `applyLang()` L2154
**`/dinner/` dinner/index.html** — `DEFAULT_SCHEDULE` L622 · 저장 키 `K_SCHED/K_MEMBERS/K_EAT/K_DATE` L657~660 · `computeDay()` L854 · `render()` L876 · `saveDate()` L1010 · `buildShareText()` L1034 · `openModal(tab)` L1111
**`/hub/` hub/index.html** — `I18N` L1646 (ko/en/zh) · `TAB_KEYS` L2048 · `layout()` L2068(인디케이터·연결선 위치) · `updateStuck()` L2081(sticky 탭 보드) · `revealPanel()` L2093 · `applyLang()` L2105 · `selectTab()` L2131 · `dcCopyBtn` L2208(`DisplaySwitch.exe /clone` 복사·토스트) · `renderTaxFree()` L2291 · 키보드 `ArrowLeft/Right`·해시 `#progressive|#single|#cl|#rx|#display` · localStorage `hub_lang` · 외부 카드 링크 `option-pro/single-vision/`·`option-pro/contact/`·`option-pro/rx-receipt/`
**`/contact/` contact/index.html** — `LS_PREFIX='cl_conv_'` L1153 · `BRANDS` L1156 · `LINES` L1170(가격·스펙 데이터) · `photoFor()` L1348 · `vertexCorrect()` L1694 · `computeEye()` L1745 · `renderProducts()` L2044 · `renderPriceList()` L2152 · `renderView()` L2249

## 빌드 · 검증 · 배포 (한 줄)
- 로컬 확인: 루트에서 `python3 -m http.server 8080` → `/fx/` 등 경로 열기 (빌드 없음)
- 배포: `main`에 push → GitHub Pages 자동 배포 (Actions 워크플로 없음)
- 수정 시 규칙: HTML/CSS/JS/에셋을 바꾸면 `sw.js`의 `CACHE` 버전을 올린다(`AI/*.md`만 바꿀 때는 올리지 않음)
- 점검: 브라우저 콘솔 오류 0 · 390px 가로 넘침 0 · 기존 URL(`/`, `/fx/`, `/lens/`, `/dinner/`, `/contact/`, `/mark/`, `/hub/`) 유지
- 배포 확인: push 후 https://narcionv-dev.github.io/kkabi-office/ 를 새로고침(서비스워커 캐시는 `sw.js` `CACHE` 버전으로 무효화)
- `/dinner/`·`/contact/`는 `robots.txt` + `noindex` 메타로 색인 차단 유지

## 자주 찾는 수정 지점
- 새 문구·다국어 → `fx/index.html` `I18N` L5682 + `t()` L6215 (ko/en/zh) · `mark/index.html` `applyLang()` L1924
- 환율 소스·폴백 → `applyData()` L6180 · `FALLBACK_RATES` L5892 · `open.er-api.com`
- 렌즈 등급·가격표 → `#panelLens` L3655 (브랜드 탭 `data-brand` L3663~) · 체험 `#panelTry` L3928 · 설계 `#panelDesign` L5110
- 에실로 Transitions 프로모션(GRADE 5~7 ~12월 +110,000원 · 1월부터 +200,000원) → `TRANSITIONS_PROMO`(L~7030)·`transitionsPriceFor()`·`renderLensPromo()` — `endsAt`만 고치면 기간 연장
- 각인 추가 → `mark/markings.js`(2차 DB·공식 키) 또는 `mark/*2026*.js`·`dio-official-2026.js`(공식 모듈) → `buildAll()` L967에서 합침
- 근무표 갱신 → `dinner/index.html` 모달 ② 탭 L523 · 기본 명단 `DEFAULT_MEMBERS` L607 (22명) · 기본값 `DEFAULT_SCHEDULE` L622 (2026-12·2027-01, COO=용준·경영자회의=현석 미출근·반차는 `early`)
- 콘택트 가격·사진 → `contact/index.html` `LINES` L1170 + `contact/assets/*.webp`
- PWA 캐시 목록 → `sw.js` `ASSETS` (루트 셸 5개 — `./`·`index.html`·`manifest.webmanifest`·`favicon.svg`·`icons/icon-192.png`, 서브페이지 HTML·매니페스트·이미지·데이터 JS는 런타임 캐시)

## localStorage 키 (스키마 깨뜨리지 말 것)
`/` `kkabi.room.v1` · `kkabi.memo.v1` · `/fx/` `fx_*` · `/lens/` `lens_*` · `/dinner/` `dinner_{sched,members,eat,date}_v1` · `/contact/` `cl_conv_*` · `/mark/` `mark_lang` · `/hub/` `hub_lang`

## 주의
- **공개 저장소** — 개인정보·실명·전화·주소·API 키를 코드에 넣지 않는다.
- 확인되지 않은 렌즈 브랜드·가격·스펙을 지어내지 않는다.
- 대용량 인라인 파일(`fx/index.html` 약 710KB) 수정 후에는 JS 구문·콘솔 오류 0을 확인한다.
- `sw.js` 하나를 7개 경로가 공유한다 — 버전을 올리면 캐시가 갱신된다(v115부터도 install는 루트 셸 5개만 다시 받고, 서브페이지·자산은 방문/요청 때 런타임 캐시로 채워진다).
- `/hub/`는 외부 요청 0건(시스템 폰트 스택·인라인 SVG)과 12px 이상 텍스트·44px 이상 터치 타깃을 유지한다. 단초점 카드는 외부 사이트(`option-pro/single-vision/`)로 새 탭(`rel="noopener noreferrer"`) 연결.

## 갱신 규칙
PR에서 디렉토리·화면·주요 심볼·빌드/배포 방식이 바뀌면, 이 `AI/MAP.md`의 해당 1줄도 함께 갱신한다.
