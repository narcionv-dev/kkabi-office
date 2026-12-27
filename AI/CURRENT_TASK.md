# 현재 작업 지시서 (CURRENT_TASK)

새로운 기능을 개발하거나 수정할 때 **ChatGPT(기획/지시) → Muse(디자인) → Pickle(구현/검증) → Kling(영상/모션)** 순서로 이 문서를 기준으로 작업을 전달하고 결과를 기록합니다.

---

## Task (2026-12-27, `/mark/`·`/lens/`) — **모바일 접근성·가독성 UI/UX 1단계 개선 (PR 제출)**
담당 **까비(직접 구현·검증)** · 기준 `origin/main` `30efba2` · 브랜치 `feat/ux-mark-lens-mobile-a11y` · `sw.js` **v117 → v118**

### Goal
UX/UI 감사(`work/ux-audit/`)의 `/mark/`·`/lens/` 모바일 결함을 1단계로 개선한다 — 12px 미만 글자, 44px 미만 터치 타깃, 다크 모드 대비 4.5:1 미달, `/lens/` 320px 가로 넘침, `/mark/` 빈 결과 제보 경로 부재, `/mark/` 검색어 URL 동기화. 다른 페이지는 무수정, PR만 생성(병합은 사용자 확인 후).

### Change (`mark/index.html`, `lens/index.html`, `sw.js` v118, AI docs)
- **`/mark/`**: `.lang-btn`·`.nav-btn`·`.copy-btn`·`.q-clear`·`.tg` 44px; 12px 미만 1,466곳 → 0(CSS 26개 선언 12px+ 및 SVG 도식 라벨·상자 보정); `--on-accent` 도입으로 다크 선택 칩/버튼 3.68:1 → 4.85:1, 라이트 `--text-sub` #6b7280 → #4b5563; 빈 결과 “GitHub에 제보하기” 링크(KO/EN/中文, 44px, 새 탭); `?q=` URL 동기화(로드 복원·입력 반영·초기화/지우기 제거·popstate, XSS 안전).
- **`/lens/`**: 320px 넘침 33px → 0(≤360 카드 padding 12·표 `min-width:0`·행 머리 26px·헤더 자간/줄바꿈); `.ltc-idx`·`.grade-steps` `auto-fit minmax(44px,1fr)`로 320px 터치 44px 확보; `--on-accent`·`--good-fill`/`--on-good`로 다크 `.gstep.on`·`.apply-grade-btn`·`.grade-tag`·`.ltc-go` 등 3.68:1 → 4.85:1, 라이트 `.pros-title` 3.46/2.93 → 5.04/4.61:1.
- **`sw.js`** v118(`ASSETS` 루트 셸 5개 유지).

### Test Result (2026-12-27, `work/mark-lens-verify/`)
- esprima 인라인 스크립트 구문 검사 통과. **데스크톱 웹 기준 `verify_desktop.py` 72/72 통과**(1280×800·1440×900 × 라이트/다크) — `/mark/`·`/lens/` 넘침 0, 12px 미만 0, 44px 미만 버튼 0, 대비 미달 0, 콘솔/페이지 오류 0, `/mark/` `?q=DIO` 복원·URL 반영/제거·2열 결과·빈 결과 제보 링크·펼침 상태, `/lens/` 2열·한미 5열·등급 적용/가격 선택/두께 계산 상태. 모바일 기본 확인 `verify.py` **96/96 통과**(320×640·390×844 × 라이트/다크 — `?q=` XSS 미실행 포함). 스크린샷 `work/mark-lens-verify/shots/`.

## Task (2026-12-27, `/dinner/`) — **명동점 12·1월 휴무표 최신본 대조 반영 (완료)**
담당 **까비(직접 구현·검증)** · 기준 `origin/main` `2ed71ee` · 브랜치 `feat/dinner-off-schedule-20261227` · `sw.js` **v116 → v117**

### Goal
사용자가 보낸 2026년 12월·2027년 1월 명동점 휴무표 최신 사진 2장(`attachments/2026-12-27/182525-878d1e26c2ba409b802580b1dfa81b02.jpg`·`182526-5fd3e28072824ac295b56631e024bb19.jpg`)을 31일 전수 대조해 `schedules/`·`/dinner/`·미니앱 2곳에 일괄 반영한다.

### Change (`dinner/index.html`, `sw.js` v117, AI docs)
- `DEFAULT_SCHEDULE`: 12월 10일·1월 22일 갱신(준혁·규현 추가, 종원 대전·번호 정정, 휴무 교체 2건, 반차/조퇴·메모 추가).
- 명단 22명·은지 휴무·경영자회의(현석)/COO(용준) 미출근·12/15~31 규현 병가 규칙 유지.

### Test Result (2026-12-27, `work/schedule-1227/`)
- esprima 구문 검사 통과 · `verify.py` **42/42 통과** — 대표 25일의 휴무/메모/태그, 390px 넘침 0, 콘솔 오류 0.
- `check.mjs`로 `/dinner/`·미니앱 2곳 데이터 62일 전수 일치 확인(0 오류).

## Task (2026-12-24, `/fx/`) — **1단계 순수 UX 다듬기 · 시선 위계 · 점진적 노출 · 배지 절제 · 1줄 요약 바 (완료)**
담당 **까비(구현·검증·병합·배포)** · 기준 `origin/main` `1aaaf01` · 브랜치 `ux/fx-stage1-polish` · `sw.js` **v115 → v116**

### Goal
사용자가 "다듬기부터 해줘"로 승인한 `순수 UX 6대 개선안`(노션 `43f000b8-83c8-81e7-b9ce-f3370b5f1ad6` 하단 보강)의 **1단계(시선 정리)**를 `/fx/`에 기능·계산·데이터 변경 없이 적용한다. 기존 기능·계산식·가격표·프로모션 로직(`TRANSITIONS_PROMO` 등)·탭 구조 100% 보존, 다른 페이지 무수정, `sw.js` `ASSETS` 루트 셸 5개 유지.

### Change (`fx/index.html` 1파일 · CSS 블록 1개 + HTML 편집 + i18n 2키, `sw.js` v116, AI docs)
1. **시각 위계 3단(핵심 수치 → 1줄 이유 → 연한 각주)** — `#lensQuoteBox`를 flex column으로 두고 `order`만 바꿔 `견적 합계`(12px text-sub) → **`#lensTotal`**(`clamp(34px,9.6vw,44px)` 800 · 390에서 37.4px) → `#lensSummary`(14px text-sub) → 내역·외화·각주(연함) 순으로 재배치. 환율 `.summary-bar` 테두리 제거·14px 800 한 줄 결론, 설계 `.dsn-float b` 14px·`.dsn-metric-v` clamp(13.5px,3.6vw,16px). 데스크톱(≥1024) `.card` padding 20px, `.panel-title` 16px, `.lens-section` 간격 18/14px.
2. **전문 용어·계산 근거·긴 설명 점진적 노출(`<details class="ux-more">`)** — 디자인 탭 `#dsnBasis`(`계산 근거 보기`: 편심 식 `#dsnDecentLine` · 설계 보정·사지타 근사 노트), 실사 시야 카드 `viewer-more`(`catalog-note` 뷰어 설명), 계산기 탭 `calc-more`(`calcTip`), 체험 카드 6개 `.try-more`(시야 비교·안팎 시야·유해광선·변색·편광·가입도[hidden]) — 내용·id·data-i18n 속성 그대로 유지. i18n 키 `uxCalcBasis`(계산 근거 보기/How it's calculated/查看计算依据)·`uxDetails`(자세히 보기/Details/查看详情) ko·en·zh 추가.
3. **이모지·컬러 배지·테두리 절제** — 탭 5개(짧은 라벨 포함)·페이지 제목·숏컷·패널/카드 제목·모달 제목 등 **44개 i18n 키 × ko/en/zh(정의 135곳 + HTML 대체문 38곳)**의 앞머리 이모지 제거(문구는 그대로). `.fold-meta` 중립 칩(text-sub, chip-bg), `.lens-promo` 파란 원색 → 차분한 앰버 노트 톤(라이트/다크 변수 `--promo-*`), `#lensQuoteBox .quote-promo`는 중립 점선.
4. **하단 고정 견적 요약 바 1줄 정돈** — `.qbar-main` 가로 정렬(라벨 text-sub + 요약 + 20px 총액), 그림자 완화. 기존처럼 견적 영역이 화면 밖일 때만 표시, 클릭 시 이동 기능 유지.
5. **조작감·가독성** — `.dsn-row`·`.zone-toggle` 터치 높이 44px, Add·도수 슬라이더 값 정렬(변경 없음 유지), `details.ux-more` 요약 44px 터치타깃·focus-visible·`prefers-reduced-motion` 안전.
6. **`sw.js` v115 → v116** — `CACHE`만 올림. `ASSETS` 루트 셸 5개 그대로. 다른 페이지(`/lens/`·`/mark/`·`/contact/`·`/dinner/`·`/hub/`·`/`) 무수정. `loading="lazy"` 34 · `decoding="async"` 34 유지.

### Test Result (2026-12-24, `work/fx-ux-stage1-verify/`)
- `scenario.py` 전/후 동일성: main(`1aaaf01`)과 브랜치에 같은 32단계 시나리오(환율·수수료·계산기·브랜드 3종 가격표·옵션/환산·등급 7종·Add·체험 6카드·설계 4굴절률/도수 변경·EN/中文) → 출력 31그룹 전부 일치, 차이 1건은 의도한 프로모션 배너 이모지(🎁) 제거뿐 → **계산값 변화 0**. 콘솔 오류 0.
- `verify.py` **107/107 통과** — 390×844·360×740·768×1024·1280×900·1440×900 × KO/EN/中文 + 다크(390): 탭 전환·모든 탭 가로 넘침 0·콘솔/페이지/HTTP≥400/요청 실패 0, `ux-more` 기본 닫힘·클릭 열림·3언어 라벨·내용 보존, 위계(`quote-total 37.4px` > summary 14 > breakdown 12, 순서), qbar 1줄·넓이 넘침 0·클릭 이동, 44px 터치 타깃(gstep/zone-toggle/apply/brand/price/dsn-row/tab), 탭·제목 이모지 0, `lazy` 34/`async` 34, `sw.js` v116·`ASSETS` 5개, 로컬 HTTPS SW 활성·v116 캐시·v115 정리.
- 전/후 스크린샷 43장 `work/fx-ux-stage1-verify/{before,after}_*.png` (390×844·1280×900 상단·견적·시야·qbar·설계 결과·다크).

## Task (2026-12-24, `/mark/`) — **DIO 공식 각인자료 재대조 · 신규 216행 · 기존 38코드 승격 (완료)**
담당 **까비(직접 구현·검증·병합·배포)** · 기준 `origin/main` `295e329` · 브랜치 `feat/mark-dio-official-20261224` · `sw.js` **v114 → v115**

### Goal
사용자 첨부 `누진마크_DIO공식자료_기존대조_후보_2026-12-24-*.xlsx`(`공식목록전체` 256행/163토큰)를 최신 `main`(15,191건 · 디오 124행/46코드) 기준으로 재대조하고, 공식 근거로 확인되는 신규/보강 DIO 각인 데이터를 안전하게 PR로 반영·검증·병합·배포한다(사용자 선택: `"최신 /mark/(15,191건) 기준으로 재대조 후 PR 반영 (추천)"`).

### Change (`mark/dio-official-2026.js` 신규, `mark/markings.js`, `mark/index.html`, `sw.js` v115, AI docs)
- 공식 페이지가 불러오는 `data.xlsx`(2026-12-24)가 첨부 엑셀 `공식목록전체` 256행과 행 단위 일치 확인 · 공식 페이지 `AG` 검색 결과 2그룹 확인.
- 기존 DIO 코드 겹침 40토큰(40행) → 중복 행 0, 승격 38토큰(98행 · OFFICIAL 키 38). OPTIMA `DOK`·`DOM` 2토큰(8행)은 굴절률 표기 충돌로 승격 보류.
- 신규 216행(123토큰) → `window.OPTICIAN_DIO_OFFICIAL.rows` · `attachDioOfficial()` · `b:"디오"` · `posUnknown`(위치 미기재) · 가격 없음. 교차브랜드 21행/15토큰(첨부 12 + 최신 `main` 신규 `AG`·`AT`·`INM`)은 타 브랜드 보존·디오로만 분리.
- `sw.js` v115(`ASSETS` 루트 셸 5개 유지) · `STATS.ev.dio` · `sourceStat` 3언어 · `dataNote` 정적 숫자.
- 반영 후: **15,407건**(국내 4,314 + 해외 11,093) · 공식 확인 **2,624** · 확인 필요 **12,783** · 공식 키 **2,228** · 제조사 100개 · 디오 340행/169코드.

### Test Result (2026-12-24, `work/mark-dio-official/`)
- `verify_data.py` **52/52 통과** — 공식 256행 전수 대응·중복 0·기존 KR/CL 불변·키 +254·교차브랜드 15토큰·가격·공급가 없음.
- `verify_play.py` **110/110 통과** — 로컬 HTTP 390×844·1440×900 × KO/EN/中文 넘침 0·콘솔/페이지/HTTP 오류 0·`/mark/` 외부 요청 0·신규/승격/보류/교차브랜드 검색·필터(공식 2,624·확인 필요 12,783·국내 4,314·디오 340)·도형 패드·`/hub/`·`/fx/`·`/lens/`·`/dinner/` 스모크. 로컬 HTTPS SW v115 캐시·런타임 캐시·오프라인 `/mark/`.
- 스크린샷 `work/mark-dio-official/shots/`. `루나요약코드대조` 시트는 원문 표 부재로 제외.

## Task (2026-12-24, `/hub/`) — **「화면 복제 고정」 5번째 탭 추가 (완료)**
담당 **까비(구현·검증·병합·배포)** · 기준 `origin/main` `2134218` · 브랜치 `feat/hub-display-clone-tool` · `sw.js` **v114 무수정**

### Goal
사용자가 첨부한 윈도우 화면 복제 고정 도구 zip(`복제로_돌리기.bat`·`복제로_고정_작업등록.ps1`·`설명.md`)을 `/hub/`에 새 탭(다운로드 + 사용법 요약)으로 넣고, 이어서 "사이트에서 누르면 자동으로 디스플레이복제가 되게 되는 키" 요청(`#55471`)의 대안(명령 복사 버튼 + 단축키 지정 안내)을 같은 탭에 추가.

### Change (`hub/index.html`, `hub/assets/display-clone/` 4파일, AI docs)
- 탭 5개(`#tab-display` / `#panel-display`, `data-tab="display"`, `TAB_KEYS`에 `display`), 5칸 그리드, ko/en/zh i18n, 좁은 화면 EN 탭 이름 스케일.
- 다운로드 3종: `화면_복제_고정.zip`(2,232B) · `복제로_돌리기.bat`(115B) · `복제로_고정_작업등록.ps1`(692B). zip은 UTF-8 플래그(0x800)로 재포장, bat CRLF, ps1 UTF-8 BOM+CRLF(내용은 원본 그대로).
- 명령 복사 버튼(`DisplaySwitch.exe /clone` → 클립보드 → 토스트 "복사됐어요! Win + R → Ctrl + V → Enter") · 단축키 지정 카드(`바로 가기 키` → `Ctrl + Alt + D`) · 사용법 카드 4개 · SmartScreen/.reg 안내.
- PR #67(`#55503`): 버튼·파일별 작업 설명 1줄씩(`dc_dl_*_desc` 3개 · `dc_copy_note` · `dc_key_tip` · 원인 점검 `dc_c1~4`) 추가(ko/en/zh).
- `sw.js` 무수정(v114, `ASSETS` 5개).

### Test Result (2026-12-24, `work/hub-display-clone-verify/verify.py`)
- 로컬 HTTPS Playwright **134/134 통과** — 다운로드 3종 파일명·바이트, 파일별 설명·오인 점검 4줄, 클립보드·토스트, 기존 탭/링크·TAX FREE QR, 3언어, 320~1280px 넘침 0, 탭 이름 넘침 0, 콘솔·HTTP 오류 0, SW v114.

## Task (2026-12-24, `sw.js`) — **프리캐시 추가 축소: 루트 셸 5개 (`sw.js` v114) (완료)**
담당 **까비(구현·검증·병합·배포)** · 기준 `origin/main` `70babeb` · 브랜치 `perf/sw-precache-slim` · `sw.js` **v113 → v114**

### Goal
사용자가 `/hub/` 경량화로 선택한 `① sw.js 프리캐시 축소 (첫 로드 1.65MB → 약 100KB대)` — 무거운 서브페이지 HTML·서브 매니페스트를 install 프리캐시에서 빼고 방문 시 런타임 캐시로 저장, 오프라인 폴백과 1회 방문 후 오프라인 사용은 유지.

### Change (`sw.js` v114, AI docs)
- `ASSETS` **17 → 5개**(`./`·`./index.html`·`./manifest.webmanifest`·`./favicon.svg`·`./icons/icon-192.png`, 1,730,796B → 117,139B). `/fx/`·`/lens/`·`/dinner/`·`/contact/`·`/hub/`·`/mark/` HTML·서브 매니페스트·아이콘 3종 제거.
- `fallbackFor()` 6경로 오프라인 폴백 그대로 유지 · `navigate` 네트워크 우선 + 성공 응답 캐시 저장 유지 + 짝 주소(`/hub/` ↔ `/hub/index.html`) 저장(`altUrlFor`).
- 첫 방문(아직 SW가 페이지를 제어하기 전)에도 1회 방문으로 오프라인이 되게 `activate`에서 `clients.claim()` 후 현재 열린 문서+같은 출처 즉시 자원(`cacheOpenClients`·`warmPageAssets`, lazy 이미지 제외)만 런타임 캐시에 담는다.
- `CACHE` `kkabi-office-v113` → **v114**, `activate` 구버전 캐시 정리·`skipWaiting`/`clients.claim` 유지. 페이지 HTML/CSS/JS 무수정.
- `AI/CHANGELOG.md`·`AI/CURRENT_TASK.md`·`AI/TECHNICAL.md`·`AI/MAP.md` 갱신.

### Test Result (2026-12-24, `work/sw-slim-verify/`)
- 로컬 HTTPS Playwright `verify.py` **43/43** — 프리캐시 5개(117,139B)·v113 캐시 자동 삭제·`/hub/`·`/fx/` 첫 방문 문서 런타임 캐시·`/fx/assets/*` 6장+ 런타임 캐시·오프라인 `/hub/`·`/fx/`·`/lens/` 재오픈·오프라인 `/hub/index.html`·루트 `/`·미방문 `/dinner/` 미열림·콘솔 오류 0·404 0.
- 실측 `measure.py`: `/hub/` 첫 로드 **20 → 10건**, **1,834,432B → 323,276B**; install 프리캐시 **17 → 5개(1,730,796B → 117,139B)**.

## Task (2026-12-23, `/fx/`) — **첫 진입 속도 P0 최적화 (완료)**
담당 **까비(구현·검증)** · 기준 `origin/main` `9776596` · 브랜치 `perf/fx-p0-speed` · `sw.js` **v112 → v113**

### Goal
사용자 `"일단 최적화 진행해"` — `/fx/` 첫 진입 속도를 획기적으로 줄이는 P0 최적화. 기존 기능·디자인·데이터·오프라인 지원은 유지.

### Change (`sw.js` v113, `fx/index.html`, `fx/assets/` 삭제 4장, AI docs)
- `sw.js`: `ASSETS` 프리캐시 **176 → 17개**(최소 공용 셸: 페이지 HTML 7·매니페스트 4·아이콘 4·favicon·루트), 나머지 같은 출처 정적 자산은 **cache-first 런타임 캐시**. 미참조 `glare-road.webp` 항목 제거, 오프라인 비-문서 미스는 `Response.error()`. activate 구버전 캐시 정리 유지.
- `fx/index.html`: `<img>` **34장 전부 `loading="lazy"`**(+`decoding="async"`), 숨김 체험 탭 코팅 장면 4장 초기 `new Image()` 프리로드를 체험 탭 첫 오픈 때(`coatPreloadScenes`)로 연기.
- `fx/assets/`: 미참조 `.jpg` 4장 삭제(scene-car·scene-near-far·scene-road·scene-water, 595KB). fallback용 jpg 6장 유지.
- 에실로 GRADE 5~7 Transitions 프로모션: `TRANSITIONS_PROMO.endsAt` 기준 날짜 자동 전환 확인(수정 없음).

### Test Result (2026-12-23, `work/fx-p0-perf/`)
- 로컬 HTTP `verify_p0.py` **88/88**, 로컬 HTTPS(SW) `verify_sw.py` **23/23** 통과. 첫 로드 요청 188 → 20건, 이미지 요청 9 → 0건, 프리캐시 176(12.78MiB) → 17(1.65MiB).

## Task (2026-12-23, `/mark/`) — **OptoGrid 97건 재대조 · 미수록 후보 3행 추가 (PR 제출)**
담당 **까바(구현·검증)** · 기준 `origin/main` `68415e9`(PR #61 후) · 브랜치 `feat/mark-optogrid-candidates` · `sw.js` **v110 → v111**

### Goal
`누진마크_OptoGrid_1차미일치후보_2026-12-22.xlsx`(후보 97행 · 설계 31종)을 최신 `main`(15,188건)과 정밀 재대조. 94행은 기존재(ABDO 2018 PDF 공식 확인 91 · OptoGrid 확인 필요 3)라 제외, 미수록 후보 3행만 `확인 필요`로 `/mark/`에 추가(공식 승격 금지 · 자동 병합 없이 검수 대기).

### Change (`mark/markings.js`, `mark/index.html`, `sw.js` v111, AI docs)
- 97행 재대조 — 기일치 94(92 코드+굴절률 · 2 코드-only) · 신규 3. 31설계 — 28 전부 기존재 · 2 부분(Kodak Easy 6/7 · Kodak Precise Digital 4/5) · 1 미존재(Kodak Unique HD 0/1).
- 신규 3행: `Signet Armorlite` `Kodak Precise Digital` `KPD` · `Kodak Unique HD` `KU HD` · `Kodak Easy` `KEY` — `b:"Signet Armorlite"` · `ns:[코드]` · `tp:"progressive"` · `i/m/f/corr/tx` 빈 값 · `s:"OptoGrid"`. OFFICIAL 키 추가 0.
- `OPTICIAN_MARKINGS` 11,090 → **11,093행**(+3) · 화면 15,188 → **15,191건** · 공식 확인 2,310 유지 · 확인 필요 12,878 → **12,881건** · 제조사 100개 그대로.
- `mark/index.html` 정적 숫자(15,191 · 11,093 · 12,881) · `sw.js` v111. 상세 `drafts/optogrid-97-recheck-20261223.md`.

### Test Result (2026-12-23, `work/mark-optogrid-3/verify_optogrid3.py`)
- 데이터 불변식 + 390×844·1440×900 × KO/EN/中文 브라우저 검증(결과는 아래 최종 기록 참조). PR 제출본(까바 구현). 검수·병합은 까비·주민균 몫.

## Task (2026-12-22, `/hub/`) — **안경원 통합 허브 4칸 런처 신설 (완료)**
담당 **까비(구현·검증)** · 기준 `origin/main` `748cf4e` · 브랜치 `feat/hub-4tab-launcher` · `sw.js` **v105 → v106**

### Goal
사용자 손그림 구조(상단 4칸 카드 `누진`·`단초점`·`CL`·`Rx` → 선택 시 아래 패널에 사이트 정보·바로가기)의 통합 허브를 `kkabi-office/hub/index.html`(`/hub/`)로 신설. 노션 `UX/UI 창고` 레퍼런스를 반영한 프리미엄 옵티컬 부티크 톤.

### Change (`hub/index.html` 신규, `sw.js` v106, AI docs)
- 헤더(타이틀·`KO/EN/中文` 토글·라이트/다크) · 4칸 카드 보드(390px 한 줄 4열·라인 SVG 아이콘) · 슬라이딩 활성 인디케이터 · 아래 패널 연결선·화살표 · 사이트 정보 카드(배지·번호·타이틀·요약·스펙 칩·CTA) · `매장 업무용 ../dinner/` 링크.
- 누진: `../fx/`(베타)·`../lens/`(정식)·`../mark/`(누진 마크 검색기) / 단초점: `https://narcion-spec.github.io/option-pro/single-vision/` 새 탭 / CL: `../contact/` / Rx: 준비 중 카드 + `../lens/`·`../mark/` 빠른 링크.
- `I18N` ko/en/zh(`hub_lang` 유지), `role="tablist"`·`aria-selected`·키보드 `ArrowLeft/Right`·해시 `#progressive|#single|#cl|#rx`, 외부 요청 0건, 12px+ 텍스트, 44px+ 타깃, 가로 넘침 0.
- `sw.js`: `kkabi-office-v106`, `ASSETS`+`./hub/`·`./hub/index.html`, `fallbackFor()` `/hub/`.

### Test Result (2026-12-22, `work/hub-verify/verify_local.py`)
- 로컬 HTTP **532검사 · 실패 0** — 390×844·1440×900 × 라이트/다크 × KO/EN/中文, 콘솔·페이지 오류 0·외부 요청 0·가로 넘침 0·12px 미만 텍스트 0·44px 미만 타깃 0·탭 전환·해시 직진입·키보드·언어 전환. 병합 `26a7c32`(PR #57)·Pages run `50962765280` 성공 후 라이브 검증 `work/hub-verify/verify_live.py` **264검사 · 실패 0**.

---

## Task (2026-12-22, `/mark/`) — **JIC VISION 2022 누락후보 신규 21행 추가 (PR 제출)**
담당 **까바(구현·검증)** · 기준 `origin/main` `e51ef51`(PR #55 후) · 브랜치 `feat/mark-jic-21-pending` · `sw.js` **v104 → v105**

### Goal
`누진마크_누락후보_JIC_2026-12-21.xlsx`(시트 `누락후보_JIC`, 41행) 중 기존 데이터에 없는 21행을 그 `확인 필요`로 `/mark/`에 추가. 출처 JIC VISION (2022-05-24, 3차 자료) · 공식 확인 승격 금지 · 자동 병합 없이 검수 대기.

### Change (`mark/markings.js`, `mark/index.html`, `sw.js` v105, AI docs)
- 41행 재대조: 1~20행(`다비치PB` 15·`다비치PB단종` 5)은 PR #55의 JIC 22행과 완전 일치(중복 0). 21~41행 21건만 추가 — `팔콘` 4(`FW 4`·`FN 4`·`FR 4`·`FS 4`) · `에실로디벨럭스` 4(`DL/B`·`DL/T`·`DL/O`·`DL/S`) · `으뜸` 9(`R`·`TP`·`LC`·`C`·`V7`·`F`·`DP`·`C`·`W`) · `니덱` 2(`UM`·`ge`) · `토카이` 1(`BS-C` `**`) · `니콘단종제품` 1(`씨맥스 파워 AP` `CP`).
- 형식: `b` 기본 브랜드 · `n` `[브랜드] 제품명` · `ns:[마킹]` · `tp:"progressive"` · `s:"JIC VISION 2022"` · `i/m/f/corr/tx` 빈 값. 해시태그 정리 — `** (#별#기타)` → `**` · `CP(#기타)` → `CP`.
- `OPTICIAN_MARKINGS` 11,069 → **11,090행**(+21) · `OPTICIAN_MARKINGS_OFFICIAL` **1,974키**(추가 0) · 화면 **15,188건** · 공식 확인 2,310 유지 · 확인 필요 12,857 → **12,878건** · 제조사 칩 97 → **100개**.
- `mark/index.html` 정적 meta·부제·dataNote(15,188 · 11,090 · 100개 · 12,878) · `sw.js` v105.

### Test Result (2026-12-22, `work/mark-jic-21/verify_jic21.py`)
- **87검사 · 실패 0** — 390×844·1440×900 × KO/EN/中文 콘솔·페이지 오류 0·가로 넘침 0·외부 요청 0, 부제 `15,188건 · 100개 제조사`, 필터 2,310/12,878, 신규 21행 검색·배지(`JIC VISION 2022`·`카탈로그 확인 필요`)·제조사 칩·필터, 회귀 `다비치PB`(22)·`Varilux XR`·`MY17`·`FG`·`CCCO`. 스크린샷 `work/mark-jic-21/shots/`.
- PR 제출본(까바 구현). 검수·병합은 까비·주민균 몫. 라이브 검증은 병합 후.

## Task (2026-12-21, `/mark/`) — **글로벌 ABDO 전사 마크·확인 필요 + 나라별 가격 모듈 (PR 제출)**
담당 **까바(조사·구현·검증)** · 기준 `origin/main` `1ae2ba0`(PR #53 후) · 브랜치 `feat/mark-global-abdo-prices` · `sw.js` **v103 → v104**

### Goal
`work/mark-global-research/` 조사 결과를 `/mark/`에 반영: ABDO 2020·2018 원본 대조 전사(공식 확인 155행) · 기존 2차 DB 승격(222키·226행) · 확인 필요 108행 · 별도 나라별 가격 모듈(`mark/price-global-2026.js` 1,886건)·패널.

### Change (`mark/markings.js`, `mark/price-global-2026.js` 신규, `mark/index.html`, `sw.js` v104, AI docs)
- `OPTICIAN_MARKINGS` 해외 10,806 → **11,069행**(+263): HOYA 62(LifeStyle 3i 59 · Tact T3/T1 · AddPower 60 API) · NIKON 32(1.53) · Signet Armorlite 43 · Younger Optics 18 공식 + 확인 필요 108(ZEISS KR 2026 37 · e-PANOVIS 45 · 다비치PB 22 · OptoGrid 4). CZV는 PR #53의 ABDO 2018 p.342 48행 유지(2020 Split 표는 Ultra H50S 인쇄 충돌로 미추가).
- `OPTICIAN_MARKINGS_OFFICIAL` 1,599 → **1,974키**(+375 = 신규 행 153 + 승격 222). 공식 확인 1,929 → **2,310건**, 확인 필요 12,975 → **12,857건**, 화면 **15,167건 · 97개 제조사**.
- `mark/price-global-2026.js` — `window.OPTICIAN_MARK_GLOBAL_PRICES` 1,886건(JP 1,534 · KR 175 · IN 171 · UK 6), 13필드·dictionary 압축 75KB, `#gpricePanel` (시장 칩·가격 유형·검색·더 보기, KO/EN/中文). 기존 `price`·`price26` 무변경.
- 재확인 4건: ① LI31I(Indoor 1.50 13mm LI31U 오타) 공식 제외 → OptoGrid 확인 필요 · ② AddPower 60 `API` 공식(AP1 미승격) · ③ CZV Ultra 2018 U50S 유지(2020 H50S는 인쇄 이상) · ④ NIKON 공용 코드 제품군 이름 일치 79키만 승격. 추가: HOYA Amplitude 1.52 `A51`→`AS1` 오독 보정(기존 Grez 행 승격).
- `sw.js` v104 · `mark/index.html` 정적 숫자·i18n·패널.

### Test Result (2026-12-21, `work/mark-global-verify/verify.py`)
- **133검사 · 실패 0** — 데이터 불변식(국내 3,883 바이트 동일 · 기존 10,806행/1,599키 보존), 390×844·1440×900 × KO/EN/中文 오류 0·넘침 0·외부 요청 0, 검색 `LI17O·LI31I·LI31U·API·AP1·H50S·U50S·EN·KZ6·SPR50·EPC 40·CCCO·다비치PB·NT2·FG`, 필터 2,310/12,857·CZV 48, 가격 패널 조작·EN/中文 라벨. 스크린샷 `work/mark-global-verify/shots/`.
- PR 제출본(까바 구현). 검수·병합은 까비·주민균 몫. 라이브 검증은 병합 후.

## Task (2026-12-21, `/mark/`) — **1단계 공식 근거 166행(SEIKO JP 118 + CZV 48) 반영 (PR 제출·병합)**
담당 **까비(직접 구현·검증·병합·배포)** · 기준 `main` `e3b088b` · 브랜치 `feat/mark-seiko-jp-czv-166` · `sw.js` **v102 → v103**

### Goal
`work/mark-research-2026-12-21/` 조사 산출물 중 **1단계 공식 근거만** `/mark/`에 반영 — SEIKO JP 공식 스펙 118행 + CZV(ABDO 2018 p.342) 48행. 2단계 `frame3000` 2012 차트와 3단계 해외 가격은 제외.

### Change (`mark/markings.js`, `mark/index.html`, `sw.js` v103, `AI/MARK_COLLECTION.md`)
- `OPTICIAN_MARKINGS`: 해외 10,640 → **10,806행**(+166, 행 서명 중복 0). SEIKO JP spec 118행(`pu:true` 위치 미기재 · `シナジー 1.50` 굴절률 1.60 원문 보존 · 신규 코드 34종) + CZV 48행(코드형 44 + 기호형 4 `ns:[]`·`tx`만, 신규 브랜드 · 고유 코드 38종).
- `OPTICIAN_MARKINGS_OFFICIAL`: +157키(SEIKO 118 · CZV 39) = **1,599키**. 행 기준 166행 모두 `공식 확인`.
- `mark/index.html`: `pu`→`posUnknown` 카드 `제품마크 … · 위치 미기재`(도식 대신), `markPositionUnlisted` 3언어, `STATS.ev.seikoJp`, 출처별 수치를 검증 행 수로 집계(CZV 48행 → ABDO 2018 104건), `sourceStat` 3언어, 정적 숫자 **14,904건 · 96개 제조사 · 공식 자료 11종 · 1,929 / 12,975**.
- 공급가·원가 0건. `sw.js` v103. `AI/MARK_COLLECTION.md` §4.4.4·`AI/CHANGELOG.md`·`AI/MAP.md` 갱신.

### Test Result (2026-12-21, 로컬 http Playwright Chromium · `work/mark-pr55/verify.py`)
- **69/69 통과** — 390×844·1440×900 × KO/EN/中文 가로 넘침 0·콘솔·페이지 오류 0·외부 요청 0. 검색 `FG`·`VNA`·`シナジー 1.50`·`CZV`·`U50S`, 제조사 칩 `CZV 48`·`세이코 · SEIKO 689`, CZV 필터 48건(기호형 —/20H 포함), `위치 미기재` 표시, 도식 없는 확인. 스크린샷 `work/mark-pr55/shots/`.
- **라이브 검증 51/51 통과** — `https://narcionv-dev.github.io/kkabi-office/mark/` · Pages 배포 `917170a`·`sw.js` v103 · 초기 수치, `FG`/`VNA`/`シナジー 1.50`/`CZV`/`U50S` 검색, `CZV 48` 칩 필터, `위치 미기재` 표시, 390×844·1440×900 × KO/EN/中文 넘침 0·콘솔 오류 0. 스크린샷 `downloads/mark-v103-live-*.png`.

## Task (2026-12-20, `/fx/`·`/lens/` UX/UI 창고 개선) — **노안 가독성·44px 터치·전환 피드백·모달 잘림·`/lens/` 넘침 (배포 완료)**
담당 **까비(직접 구현·검증·병합·배포)** · 기준 `main` `6b358ba` · 브랜치 `feat/lens-ux-warehouse-upgrade` · `sw.js` **v98 → v99**

### Goal
`narcionv-dev/kkabi-office`의 누진렌즈 페이지 `fx/index.html`·`lens/index.html`을 UX/UI 창고 원칙(Laws of UX · Checklist Design · Impeccable · Ripplix · web-design-guidelines)에 맞춰 개선: 노안 손님 가독성(12px 미만 0·보조 문구 12.5~13px·회색 대비 상향), 44px 터치 타깃, 전환 피드백(가격표 셀 펄스·견적/요약 바 숫자 플래시), `/fx/` 좌·우 비교 모달 하단 잘림(P1-8) 수정, `/lens/` 390×844 가로 45px 넘침 해소·KO 라벨 한국어 통일, `sw.js` v99·협업 문서 기록. 기존 기능·데이터·다국어·`BLUR_GAIN`/`CLEAR_SHRINK`/`VIS_GAIN`·`radial-gradient` 마스크는 불변.

### Change
- **`fx/index.html`**
  1) `font-size` 12px 미만 224곳 → 12px, 주요 보조 문구 12.5~13px, `clamp()`/SVG text/`em` 정리, `.gz-label`·`.gz-side` `max(12px, …)`. `--text-sub` 라이트 `#6b7280`→`#4b5563`(7.56:1), 다크 `#94a3b8`→`#a9b8cc`(7.26:1), `opacity` 흐림 제거.
  2) `.clear-btn` 44px 상자(26px 원형 유지), `.lang-btn`·`.shortcut-btn`·`.refresh-btn`·`.tab`·`.currency-select`·`.amount-input`·`.search-input`·`.chip-btn`·`.swap-btn`·`.fav-btn`·`.fee-toggle`·`.clear-history`·`.clear-btn`·`.extra-input`·`.apply-link`·`.apply-btn`·`.apply-grade-btn`·`.expand-btn`·`.scene-btn`·`.zone-toggle`·`.zone-chip`·`.gnav-btn`·`.gstep`(모바일 gap 2px)·`.compare-wrap summary`·`.cmp-row`·`.nfr-*`·`.ev-*`·`.try-*`·`.tpl-btn`·`.thk-*`·`.crv-auto`·`.asp-*`·`.try-polar-btn`·`.ccp-sbtn`·`.myo-toggle`·`.dsn-pill`·`.type-tab`·`.modal-close-btn`·`.dl-*`·`input[type=range]`·조건부 버튼(`.rate-alert-retry`·`.fee-chip`·`.hist-item`·`.tzoom-pick`·`.tzoom-nav`·`.tzoom-dot`) → 최소 44px.
  3) `gradeApplyBtn` 클릭 → 선택 `.price-cell.selected`에 `.cell-pulse` + 그 셀로 스크롤(폴백 견적 박스). `paintQuoteNumber()`로 `#lensTotal`·`#quoteBarTotal` 금액 변경 시에만 `.num-flash`. `prefers-reduced-motion` 대응.
  4) P1-8: 모바일(≤859) `#dlComparePane`에서 `.try-note`를 `.dl-spec` 위로, 간격 압축. 데스크톱(≥860) `.dl-pills` 2줄 wrap·row-gap 6px·`.dl-stage max-width: calc((94dvh − 410px)×1.6)` → 1440×900·1024×768 스크롤 0. 720~859 `.dl-stage max-width: calc((100dvh − 640px)×1.6)`. `body.modal-open .pen-fab{display:none}`. `fitViewerStage()` 1열 안전 여유 10px.
- **`lens/index.html`**
  1) `font-size` 12px 미만 60곳 → 12px·주요 보조 12.5~13px, `--text-sub` 대비 상향(위와 동일).
  2) 44px 터치 타깃(위 공통 + `.price-cell`·`.ltc-input`·`.ltc-chip`·`.ltc-bar-row`·`.ltc-go`·`.beta-link`·`.ccp-sbtn`·`.modal-close-btn`·`input[type=range]`).
  3) `.layout { grid-template-columns: minmax(0,1fr) }`·`.layout > * { min-width:0 }`(820px 이상 `minmax(0,1.05fr) minmax(0,0.95fr)`) → 390×844 가로 넘침 45px → **0px**.
  4) KO 라벨: `scoreDistance/scoreIntermediate/scoreNear/scoreDistortion`, `gradeAdvantage/gradeRecommended` i18n 추가, `LENS_CATALOG` 7개 등급에 `advantageKo`/`recommendedKo`, `lensGradeText()`, 비교표 헤더 `t("gradeAdvantage")`, `catalogOption`(`data-i18n-html`). EN 모드에서만 영어 표시.
  5) `paintQuoteNumber()`·`.cell-pulse`·`.num-flash`(fx와 동일).
- **`sw.js`** `kkabi-office-v98` → **v99** · `AI/CHANGELOG.md`·`AI/CURRENT_TASK.md` 갱신.

### Acceptance Criteria
- [x] 12px 미만 텍스트 0 (fx 224곳·lens 60곳 정리 + 보조 문구 12.5~13px + SVG/em/clamp 포함)
- [x] 흐린 회색 대비 상향 (라이트 4.83:1→7.56:1, 다크 5.71:1→7.26:1)
- [x] 40px 미만 터치 요소 → 44px 이상 (×·언어·초기화·숏컷·계산기/브랜드/등급 탭·이전/다음 등급·가격셀·슬라이더 등)
- [x] `이 등급(Grade X) 가격표에 적용` → 선택 셀 펄스 + 셀로 스크롤
- [x] 가격표/옵션/안경테 변경 시 `#lensTotal`·`#quoteBarTotal` 숫자 변경 플래시(값이 바뀔 때만)
- [x] `/fx/` 좌·우 비교 모달 P1-8: 390×844 안내문 화면 안(스펙표 위)·1440×900/1024×768 내부 스크롤 0·768×1024 안내문 화면 안·모달 열린 동안 메모 버튼 숨김
- [x] `/lens/` 390×844 가로 넘침 0px (`scrollWidth 435 → 390`)
- [x] `/lens/` KO 라벨 한국어 통일(`원거리/중간거리/근거리/왜곡 제어/강점/추천 대상`)·EN 전환 시 영어
- [x] `sw.js` v99 · `AI/CHANGELOG.md`·`AI/CURRENT_TASK.md` 갱신
- [x] 로컬 Playwright 206 + 216 + 38검사 · 실패 0 (라이트/다크 × KO/EN/中文 × 390/1440 × 5탭/3탭, details·숨김카드 펼침)
- [x] 브랜치 푸시 → PR → `main` 병합 → GitHub Pages 배포 → 라이브 HTTP 200·v99 확인

### Test Result (2026-12-20, 로컬 http Playwright Chromium · `work/lens-ux-warehouse/`)
- `verify.py` **206검사 · 실패 0** — fx KO/EN/中文 × 390/1440 × 5탭 + lens KO/EN × 390/1440 × 3탭: 콘솔·페이지 오류 0, 가로 넘침 0, 12px 미만 텍스트 0, 44px 미만 타깃 0, KO 라벨/EN 라벨, 셀 펄스·숫자 플래시(가격셀·옵션·안경테), dlModal 390 `noteBottom 812.9 ≤ bodyBottom 832`·`noteTop 755 < specTop 831`·order 1, 1024×768 `scrollH 607 = clientH 607`, 1440×900 `731 = 731`, 768×1024 안내문 화면 안, viewerModal 390/768/1024/1440 `maxChildBottom ≤ vh`·`scrollH = clientH`, `.pen-fab display:none`(modal-open), lens ccpModal 카드 화면 안.
- `verify_extra.py` **216검사 · 실패 0** — 라이트/다크 × KO/EN/中文 × 390/1440 × fx 4탭/lens 3탭, 모든 details·숨김 카드(`try-card--hidden`) 펼친 상태에서 넘침·12px 미만·44px 미만·콘솔오류 0.
- `verify_flows.py` **38검사 · 실패 0** — 1.6/G5 400,000 → Transitions 600,000 → 안경테 +50,000 650,000, HOYA·한미 전환 넘침 0, 초기화 0원·환율적용 비활성, KO→EN/中文 금액 유지, 계산기 7×8=56.
- 스크린샷: `work/lens-ux-warehouse/shots/` (`fx-lens-390/1440.png`·`fx-viewermodal-390-final.png`·`fx-dlmodal-390/768/1440.png`·`lens-390/1440.png`·`lens-full-390.png`·`lens-ltc-390/1440.png`·`fx-myopia-390/1440.png` 등).

### Final Result
- `feat/lens-ux-warehouse-upgrade` → PR → `main` 병합 → GitHub Pages 배포. `sw.js` **v99**. 데이터·기능 불변(가격표·`LENS_CATALOG` 수치·`BLUR_GAIN`/`CLEAR_SHRINK`/`VIS_GAIN`·`radial-gradient` 마스크 무변경).
- 원자료·스크립트: `work/lens-ux-warehouse/` (`verify.py`, `verify_extra.py`, `verify_flows.py`, `bump_fonts.py`, `shots/`, `verify.out`).

## Task (2026-12-19, `/contact/`·`/mark/` 웹 가이드라인 개선) — **web-design-guidelines 성능·접근성·보안 개선 (PR 제출)**
담당 **까바(@kkaba1)** 구현 → 까비 검수·병합·배포(PR 만, `main` 직접 푸시 금지) · 기준 `main` `e963bd3` · 브랜치 `feat/contact-mark-web-guidelines` · `sw.js` **v96 → v97**

### Goal
주민균(`@joomingyun7`) 님 비서(까비)가 `web-design-guidelines` 기준으로 점검해 요청한 `/contact/`·`/mark/` 성능·접근성·보안 개선을 반영한다. 검색 디바운스, 스테퍼 `±` 부분 갱신, `content-visibility: auto`, `translate="no"`, 클릭 카드/행 키보드 접근성, 포커스·터치 타깃, 기록 삭제 undo·XSS 방지, 다크모드 `color-scheme`, safe-area, mark 도형 패드 1패스·더 보기 append, aria-label i18n 연동. PR #43 비차단 메모의 `alcon:AIR OPTIX plus HydraGlyde Multifocal` 출처 URL 404 여부도 확인·정비한다.

### Change (`contact/index.html`, `mark/index.html`, `sw.js` v97)
- **`contact/index.html`**
  1) `priceSearch` 140ms 디바운스(+`search` 이벤트 즉시). 스테퍼 `±`는 `updateFitOnly()`로 `#res-rx`·`#summaryOut`·`#mfGuide`와 `.prod-fit` 배지만 부분 갱신(카드·이미지 DOM 재생성 0). `.prod-item`·`.price-item` `content-visibility: auto; contain-intrinsic-size: auto 320px`.
  2) `.prod-brand`·`.prod-name`·`.prod-spec`(CYL 포함)·`.pack-pcs/price/unit`·`.pi-name`·`.pi-price`·`.pi-unit`·`.res-main`·`#vdVal`에 `translate="no"`.
  3) `.prod-item`·`.price-item` `role="button" tabindex="0"` + Enter/Space, `.pack-row` `<button type="button">`. 스테퍼 `<label for>`↔`<input id>`, AXIS `inputMode="numeric"`, `#memoInput` `name`/`autocomplete="off"`/`.sr-only` 라벨. `outline: none` 3곳 → `:focus-visible` 2px accent outline, `button, a, [role="button"]` `touch-action: manipulation` + `:active`. `.pill-bar`/`#viewTabs` `role="tab"`+`aria-selected`, 기호 버튼(`-`/`+`/`✕`) `aria-label` KO/EN.
  4) 기록 `✕` 삭제 → 토스트 `되돌리기` undo, 히스토리 렌더 `summary`·`memo`·`time` `escHtml()`. `#toast`·`#res-rx` `role="status" aria-live="polite"`, 다크모드 `color-scheme: dark`, `.wrap` 좌우 `env(safe-area-inset-left/right)`.
  5) PR #43 비차단 메모: `alcon:AIR OPTIX plus HydraGlyde Multifocal` 출처 URL 재확인 — **HTTP 200 · canonical 일치 · 공식 페이지 제목 확인**, 404 재현 없어 유지.
- **`mark/index.html`**
  1) `#q` 140ms 디바운스(`timer` 활용, `search`·`#qClear`·패드·초기화 즉시). `renderPad()` `shapeCounts()` 1패스 집계(기존 `shapeCount()` 9회 재순회 제거).
  2) `paint(false)` 더 보기는 추가분만 `insertAdjacentHTML('beforeend', ...)` append, `.item` `content-visibility: auto; contain-intrinsic-size: auto 340px`.
  3) `.item-brand`·`.item-name`·`.item-idx`·`.dg-code`·`.chip-brand` `translate="no"`. `.lang-btn` 40px, `.q-clear` 40px, `.chip` 44px. `#q:focus-visible` 2px outline + 전역 `:focus-visible`, `.toast` `env(safe-area-inset-bottom)`, 다크모드 `color-scheme: dark`, `@media (prefers-reduced-motion: reduce)`, `#resCount aria-live="polite"`, `data-i18n-aria` 4곳 KO/EN/中文.
- **`sw.js`** `kkabi-office-v96` → **v97** · `AI/CHANGELOG.md`·`AI/CURRENT_TASK.md` 갱신.

### Acceptance Criteria
- [x] contact 검색 140ms 디바운스 · 스테퍼 `±` 부분 갱신(카드 재생성 0) · `content-visibility: auto` 320px
- [x] contact `translate="no"` · `role=button`/Enter·Space · `.pack-row` `<button>` · 스테퍼/memo 라벨·aria-label · focus-visible/touch-action · 탭 role/aria-selected
- [x] contact 기록 undo·`escHtml` · `#toast`/`#res-rx` status · 다크 `color-scheme` · 좌우 safe-area
- [x] HydraGlyde Multifocal 출처 URL 확인(HTTP 200, canonical 일치 — 변경 없음)
- [x] mark 140ms 디바운스 · 도형 패드 1패스(9종) · 더 보기 append · `content-visibility: auto` 340px
- [x] mark `translate="no"` · 터치 타깃 40~44px · focus-visible · toast safe-area · 다크 `color-scheme` · reduced-motion · `#resCount` aria-live · aria-label KO/EN/中文
- [x] `sw.js` v97 · `AI/CHANGELOG.md`·`AI/CURRENT_TASK.md` 갱신
- [x] Playwright 390×844·1440×900 × KO/EN — 503검사 · 실패 0 (콘솔 오류 0, 가로 넘침 0)
- [x] `feat/contact-mark-web-guidelines` 푸시 → PR 제출(merge 안 함)

### Test Result (2026-12-19, 로컬 http Playwright Chromium · `work/contact-mark-guidelines/verify.py`)
- **503검사 · 실패 0** — 390×844 · 1440×900 × KO/EN: 콘솔·페이지 오류 0, 외부 요청 0, 가로 넘침 0. CONTACT: 검색 디바운스(30ms 미반영 → 140ms 후 114→28행), 스테퍼 `±` 부분 갱신(첫 카드·이미지 동일 노드, `#recGrid` childList 변이 0, `.prod-fit` OK 14→1), 카드/팩/가격표 Enter·Space, 탭 `role="tab"`+`aria-selected`, 라벨 연결·aria-label KO/EN, 히스토리 `escHtml`(메모·localStorage 주입 모두 무해화)·삭제 undo, 다크 `color-scheme: dark`, `:focus-visible` 2px. MARK: 디바운스, 도형 패드 9종(‘/’ 제외 8종 클릭 결과 = 패드 숫자), 더 보기 24→48 append(앞 24노드 동일·추가 24·제거 0), `translate="no"`, 터치 타깃(40/40/44px), `:focus-visible`, KO/EN/中文 aria-label, reduced-motion. 회귀: PR #43 608검사 중 1건(병합 보정 `ab3c50d` maxSph +6 기대값 차이) · PR #44 166검사 중 1건(`sw.js` v94 기대 → v97 범프) 외 실패 0. 스크린샷 `work/contact-mark-guidelines/shots/`.
- HydraGlyde MF URL: `https://www.myalcon.com/professional/contact-lenses/monthly/air-optix-plus-hydroglyde-multifocal/` → HTTP 200, canonical 동일, title `AIR OPTIX® plus HydraGlyde® Multifocal Contacts | Alcon Professional`.

### Final Result
- PR 제출본(까바 구현, 병합은 까비·주민균 몫). `sw.js` **v97**. `/contact/`·`/mark/` 성능·접근성·보안 개선 반영, 데이터(LINES 85·ITEMS 114·LINE_PHOTO 81·LINE_PHOTO_META 81·mark 14,738건) 불변.
- 원자료·스크립트: `work/contact-mark-guidelines/` (`verify.py`, `shots/`, `regress_pr43.py`, `regress_pr44.py`, 로그).

---

## Task (2026-12-19, `/mark/`) — **EPIC 현행(574항목·555제품) 반영 + OptoGrid 251건 재대조 (PR #44)** (PR 제출)
담당 **까바(@kkaba1)** 구현 → 까비 검수·병합·배포(PR 만, `main` 직접 푸시 금지) · 기준 `main` `8156f6a` · 브랜치 `feat/mark-epic-optogrid` · `sw.js` **v94 유지(병합 시 v95 범프 필요)**

### Goal
Muse v3 패키지의 미반영 후보 중 ① EPIC 현행 PDF(190쪽, 2026-12-04 생성)를 현행 공식판으로 재대조해 `/mark/` 에 반영하고, ② OptoGrid 251건이 현재 검색기에 모두 반영돼 있는지 전수 재대조해 빠진 값(누진대)을 채운다. 원문 PDF 파일은 저장소에 넣지 않고 사실 데이터만 기존 스키마로 병합한다.

### Change (`mark/markings.js`, `mark/index.html`)
- **EPIC 현행판 파싱** — `work/mark-pr44/parse_epic_current.py`(항목 본문) + `parse_epic_index.py`(p5~18 제품명 색인, 줄바꿈 이어붙임) + `build_epic_current.py`. 결과: **574개 항목(번호 1~574) → 고유 `(제조사, 제품명)` 555건**. 검증표의 “제품 표제 571건”과는 정규화 기준 차이.
- **구판 EPIC 2020(465행)과 대조** — 457건 현행판 값으로 대체(출처 `EPIC 2026` · 근거 `EPIC 2026 PDF`), 현행판에만 있는 **98건 추가**, 구판만의 8건 중 5건은 현행판 표기로 흡수(`epik Day`→`epik Day 13/15/17/19/21` · `epik Standard`→`epik Standard 14/17` · `epik Office HD`→`epik Office UltraHD, Book/Room/Desk` · Rodenstock Canada 접두 오염 2건→`ClassicLife Free XS. M or L`·`Progressiv ClassicLife XS`), 현행판에 없는 구판 **3건**(`Attitude III Fashion 15` · `Kodak Concise` · `KODAK DSII`)만 `EPIC 2020` 유지.
- **값 정리(원문 그대로)** — 색인 줄바꿈 제품명(`Camber Steady Plus Progressive | Distance Vision` 등), 재질 반복 출력 중복 제거(`Expert DNA™` 등 555행 반복 0), MFH 여러 값 `' / '` 유지(50행 예 `14 / 15 / 16 / 17 / 18`), MFH 소수 `16.5`·`13.5` 보존(구판 `5` 오류 정정), 설계 유형 `PAL Design on Front and Back side` 19건, `Several`·빈 칸은 빈 값. **비측 각인(`ns`)은 PDF에서 그림 이미지뿐이라 빈 값 유지** — 각인 코드 생성 0. `Fitting cross location`·단종 연도·`Filters`는 스키마 필드 없음(미저장).
- **OptoGrid 251건 재대조** — 251행(ZEISS 156·Nikon 70·AO 14·Pentax 11) 전부가 현재 **241개 각인 행**에 이미 반영(ZEISS 151키 → ABDO 2020 공식 승격 151행의 `src`, 90행 = `s:"OptoGrid"` 2차 DB · 공식 승격 0). 같은 각인·다른 누진대 10키가 접혀 있던 **10행 `corr` 보정**: `12 / 14`(Presio W 3·Seemax 3) · `13 / 15`(Presio i 4).
- **숫자·i18n** — 총 14,645 → **14,738건**(국내 4,098 + 해외 10,640) · 공식 확인 **1,763건**(공식 PDF 10종) · 확인 필요 12,975 그대로 · 제조사 칩 **95개**(가짜 `XS Rodenstock Canada` 소멸) + 제조사 미상 **8건**. `OPTICIAN_MARKINGS_OFFICIAL` **1,442키**(EPIC 2026 555 + EPIC 2020 3 + 기존 884). `STATS.ev.epic20` 추가, `sourceStat` 3언어(`EPIC 2026 PDF {epic}` · `EPIC 2020 PDF(현행판 미수록) {epic20}`), 정적 HTML·meta·주석 갱신.
- **`sw.js` 미변경(v94)** — `feat/contact-fill-specs` 충돌 방지. 병합 시 `CACHE` v94 → v95 범프 필요(프리캐시 cache-first).

### Acceptance Criteria
- [x] EPIC 현행 PDF 574항목 → 555 고유 제품 반영(457 대체 · 98 신규 · 5 표기 흡수 · 3 구판 유지), PDF 파일 미커밋
- [x] EPIC 2026 공식 키 555 + EPIC 2020 잔존 3 = 1,442키 · 공식 확인 1,763건 · 총 14,738건 · PDF 10종
- [x] OptoGrid 251행 전수 대응(241행) 확인 · 누진대 보정 10행 · OptoGrid 공식 승격 0 유지
- [x] `sw.js` 무변경(v94) · PR 본문에 v95 범프 필요 명시
- [x] `AI/CHANGELOG.md` · `AI/CURRENT_TASK.md` · `AI/MASTER.md` · `AI/TECHNICAL.md` · `AI/MARK_COLLECTION.md` 갱신
- [x] Playwright 166검사 · 실패 0 (390×844·1440×900 × KO/EN/中文, 콘솔 오류 0, 가로 넘침 0)
- [x] `feat/mark-epic-optogrid` 푸시 → PR 제출(merge 안 함)

### Test Result (2026-12-19, 로컬 http Playwright Chromium · `work/mark-pr44/verify.py` · `verify.log`)
- **166검사 · 실패 0** — 데이터: 국내 3,883 리터럴 바이트 동일, Clic/Grez/ABDO 2020/ABDO 2018/Varilux 행 그대로, OptoGrid 90행 중 corr 10행만 변경, EPIC 2026 555행·키 555 전부 공식 확인, 잔존 3행 값 v94 동일, OptoGrid 251 raw 전수 대응(ABDO 2020 151 · OptoGrid 100 대응), JSON 파싱 오류 0. 브라우저: 콘솔·페이지 오류 0, 외부 요청 0, 가로 넘침 0, 카드 24건, 동적 숫자 14,738 · 95개 · 1,763 / 12,975 · PDF 10종. 검색: `epik Day 13`·`Camber Steady`·`Neurolens PAL 14`·`DirecTek Short`·`Expert DNA`·`AO Easy`·`IOT Endless`·구판 잔존 3건(`EPIC 2020 PDF`)·OptoGrid `12 / 14 mm`·`13 / 15 mm`·미승격. 필터: 검증 1,763 · IOT 공식 30 · 굴절률 5구간 · MFH 4구간 · 도형 패드 8종 · 제조사 짝 3쌍 · 복사·카메라·회귀 검색. 스크린샷 `work/mark-pr44-shots/`.

### Final Result
- PR 제출본(까바 구현, 병합은 까비·주민균 몫). `/mark/` **14,738건 · 95개 제조사(+미상 8) · 공식 확인 1,763건(공식 PDF 10종)**, EPIC 2026 555행 · EPIC 2020 잔존 3행, OptoGrid 누진대 10행 보정. `sw.js` v94 유지(병합 시 v95 범프 필요).
- 원자료·스크립트: `work/mark-pr44/` (`epic_current_name_index.json`·`epic_current_raw.json`·`epic_2026_rows.json`·`epic_2026_markings_rows.json`·`epic_2020_legacy_rows.json`·`stats.json`, `parse_epic_current.py`·`parse_epic_index.py`·`build_epic_current.py`·`apply_epic_optogrid.py`, `verify.py`·`verify.log`).

---
## Task (2026-12-19, 8차 `/contact/`) — **빈 데이터 47라인·개수·주기 채움 + Muse 피드백 3건 (PR #43)**
담당 **까바(@kkaba1)** 구현 → 까비 검수·병합·배포(PR 만, `main` 직접 푸시 금지) · 기준 `main` `8156f6a` · 브랜치 `feat/contact-fill-specs` · `sw.js` **v94 → v95**

### Goal
주민균 님 댓글(`"비어있는 데이터(예로 갯수,사이즈)등을 추가적으로 찾아서 집어넣은 자료 만들기"`)과 `[Muse]` 피드백 3건을 `/contact/`에 반영한다. `콘택트렌즈_빈데이터_채움표_2026-12-18.xlsx` 시트1 `규격 빈칸 47라인`(47건)·시트2 `개수·주기만 빈칸`(46건)의 확인값으로 `LINES.spec`·`ITEMS.pcs`/`LINES.packs[].pcs`·`LINES.cyc`/`ITEMS.cyc`의 빈칸을 채우고, 사진 출처 URL·확인일을 `LINE_PHOTO_META`에 기록하며, 멀티포컬 처방량 추천에 제조사 피팅 가이드 출처와 "최종 처방은 상담으로 연결" 안내(KR/EN)를 추가한다. 패키지 컷이 없는 4라인은 기존 빈 썸네일 플레이스홀더를 유지한다.

### Change (`contact/index.html`, `sw.js` v95)
- **시트1 `규격 빈칸 47라인` → `LINES.spec` 43라인 신규 + 4라인 null 유지** — ACUVUE 9 · 쿠퍼비전 5 · 알콘 7 · 바슈롬 14 · 인터로조 8 = 43라인에 `minSph`·`maxSph`·`cyls`·`bc`·`dia`·`noteKo`·`noteEn`을 채우고 `src`·`srcType`(official/retail/mixed)·`checked`(2026-12-18)를 기록. `다비치렌즈` 4라인(Miracle / Lovely · Palette / Lovely Mix · Reve / Dewy · Rosy D / Dear Day)은 시트1도 SPH·BC·DIA "확인 못 함"이라 `spec: null` 유지.
  - 예: `acuvue:1-Day ACUVUE DEFINE New` SPH -9.00~+1.00 · BC 8.5 · DIA 14.2, `alcon:Total 30 Multifocal` SPH -10.00~+6.00 · BC 8.4 · DIA 14.2 · ADD LO/MED/HI, `interojo:Clalen Halo Toric` CYL -0.75/-1.25/-1.75 · G.DIA 브라운 12.7/그레이 12.8, `bl:ULTRA Monthly Spherical` FitBetter +6.00~-12.00 · BC 상충(다비치 8.6 / 글로벌 8.5·8.7) 비고.
  - 기존 `다비치렌즈` 20라인 스펙은 유지하고 복합 라인 주기 비고만 보완(`New Miracle / Dolce Ring` 돌체링 1MONTH 2P, `Grace / Dear B` 그레이스 확인 필요).
- **시트2 `개수·주기만 빈칸` 46건** — `pcs` 17건: ITEMS 17행과 `LINES.packs[].pcs`(16라인 + `davich:Aqua Toric` 2P 팩)을 채움. `alcon:PRECISION7` 근시·난시는 공식 12P/27P 중 대표 12P로 두고 노트에 `12P/27P 공식` 표기. `cyc` 29라인(ITEMS 37행): 바슈롬 내츄렐·울트라 1DAY, 인터로조 8라인 1DAY, 다비치렌즈 19라인(1DAY 9 · 3DAY 9 · 1MONTH 1)에 채우고 `STR.cyc`에 `3DAY`(3일용/3-DAY) 라벨 추가. `davich:Selene`은 시트2의 `1MONTH`(glowpick 참고) 대신 공식 `davichmarket.com` 상세·기존 spec 노트와 같은 `3DAY`로 반영.
- **`LINE_PHOTO_META` 신설(81장)**: 라인 id → `file`·`src`(출처 URL)·`checked`(확인일 `2026-12-18`)·`kind`(official 64 · retail 5 · pptx 12). 공식 제품 페이지 우선, 공식 페이지가 없는 5컷은 판매처, PPTX 추출 12컷은 `downloads/09_Contact_Lens_unlocked.pptx`. `LINE_PHOTO` 81개 키와 1:1 일치. (Muse 피드백 1)
- **플레이스홀더 유지(Muse 피드백 2)**: 패키지 컷이 없는 4라인(다비치렌즈)은 `사진 없음`/`No photo` 빈 썸네일 플레이스홀더를 그대로 둠. 81장 이미지·110/114 가격표행 유지.
- **멀티포컬 피팅 가이드 출처·상담 연결(Muse 피드백 3)**: `MF_GUIDE` 4개 제조사(아큐브·알콘·쿠퍼비전·바슈롬)에 `source`(공개 피팅 가이드 URL·명칭)를 추가하고 각 추천 카드에 `출처: ...` 링크(`target=_blank rel=noopener`). 가이드 하단 `mfConsult` — KO `최종 처방·피팅은 매장 상담으로 연결됩니다 — 이 추천은 초기 선택을 위한 참고용입니다.` / EN `Final prescription and fitting are confirmed through in-store consultation — this recommendation is for initial selection only.`
- **`sw.js` v94 → v95** · `AI/CHANGELOG.md`·`AI/CURRENT_TASK.md`·`AI/TECHNICAL.md`·`AI/MASTER.md` 갱신.
- 유지: `LINES` 85 · `ITEMS` 114 · `LINE_PHOTO` 81 · `LINE_ALIAS` 85 · 멀티포컬 가이드 규칙·심플 모드·빠른 필터·요약 복사·EN·오프라인 PWA. KRW만 표기.

### Acceptance Criteria
- [x] 시트1 47건 중 43라인 `LINES.spec` 채움 · 4라인 null 유지 · 기존 다비치 20라인 스펙 보존
- [x] 시트2 pcs 17건(ITEMS 17·packs 17) · cyc 29라인(ITEMS 37) 채움, 모든 LINES/ITEMS cyc·pcs 비어 있지 않음
- [x] `LINE_PHOTO_META` 81장 파일·출처 URL·확인일·구분 기록 · `LINE_PHOTO`와 키 일치
- [x] 무사진 4라인 플레이스홀더 유지
- [x] 멀티포컬 추천 카드 4개 출처 링크 + `mfConsult` 안내 KO/EN
- [x] `sw.js` v95 · 390×844·1440×900 × KO/EN 콘솔·페이지 오류 0 · 외부 요청 0 · 가로 넘침 0 · 81장 전부 로드
- [x] `feat/contact-fill-specs` 푸시 → PR #43 제출(merge 안 함)

### Test Result (2026-12-19, 로컬 http Playwright Chromium · `work/contact-verify/verify_pr43.py`)
- **608검사 · 실패 0** — 정적: LINES 85/ITEMS 114/LINE_PHOTO 81/LINE_PHOTO_META 81(키 일치·확인일·kind), spec null 정확히 4라인, 43라인 기대값(minSph·maxSph·bc·dia·cyls) 일치, pcs 17건·cyc 29라인/37행 일치, `3DAY` 라벨, Muse 문구·출처 URL 4개, sw v95·프리캐시 81컷. 동적 390×844·1440×900 × KO/EN: 콘솔·페이지 오류 0, 외부 요청 0, 가로 넘침 0, 구면 54(사진 50·플레이스홀더 4)·토릭 20(20)·멀티포컬 11(11), 가격표 114행(사진 110·플레이스홀더 4), 81장 `naturalWidth>0`·`.imgfail` 0, 새 스펙 문구(카드) 확인, 가격표 팩 라벨(`6p`·`12p`·`2p`·`10p`·`30p`)·1알 단가(`₩10,500`·`₩3,250`·`₩7,500`·`₩1,167`), 빠른 필터 1DAY 수, 멀티포컬 가이드 출처 4줄·상담 안내 표시(KO/EN), SW `kkabi-office-v95` 172항목 프리캐시. 스크린샷 `work/contact-verify/shots-pr43/`.

### Final Result
- PR #43 제출본(까바 구현, 병합은 까비·주민균 몫). `sw.js` **v95**.
- 참고: `alcon:PRECISION7` 공식 팩은 `12, 27` 두 가지라 데이터에는 대표 `12P`로 넣고 노트에 `12P/27P 공식`을 적었습니다. `davich:Selene` 시트2 cyc `1MONTH`(glowpick 참고)는 공식 `davichmarket.com` 상세의 `3DAY`와 달라 공식 기준으로 반영했습니다. `cooper:Proclear Multifocal` 시트1 ADD 표기(`-1.50D (최대 +2.50)`)는 공식 피팅 가이드(최대 +2.50 · 단일 파워 프로파일) 기준으로 노트에 적었습니다.

## Task (2026-12-18, 7차 `/contact/`) — **다비치마켓 박스·사이즈 재확인 + 매핑 2건 교정 (PR #42)** (PR 제출)
담당 **까바(@kkaba1)** 구현 → 까비 검수·병합·배포(PR 만, `main` 직접 푸시 금지) · 기준 `main` `ef3cb7d` · 브랜치 `feat/contact-davich-market` · `sw.js` **v93 → v94**

### Goal
PR #41에서 남긴 미확보 3라인(`미라클/러블리`·`레브/듀우이`·`로시디/디어데이`)과 기존 매핑 의심 2건(`아쿠아 근시`·`팔레트/러블리믹스`)을 `davichmarket.com`에서 재확인하고, 다비치렌즈 24라인의 사이즈(BC·DIA·G.DIA·함수율 등)를 상세 페이지에서 확인 가능한 만큼 `LINES.spec`에 반영한다. 확인 결과 매핑이 틀린 2건은 교정하고, 공식 판매 페이지가 없는 라인은 플레이스홀더로 둔다.

### Change (`contact/index.html`, `sw.js` v94)
- **다비치마켓 전수 재조사**: DAVICH LENS 브랜드관(`/brand/12?rootCategoryId=3`) **117개 제품** 전수(카테고리 3 콘택트렌즈 351개 중) + 검색어 변형(미라클·러블리·레브·듀우이·듀이·로시디·디어데이·팔레트·뜨레뷰·영문).
  - `davich:Miracle / Lovely` · `davich:Reve / Dewy` · `davich:Rosy D / Dear Day` · `davich:Palette / Lovely Mix` → **현재 `davichmarket.com`에 판매 제품·패키지 사진 없음**(검색 0건, 2024~2025년 출시 라인으로 현재 브랜드관 목록에서 제외). 플레이스홀더 유지.
  - 참고(비공식): 지점 블로그상 레브 1DAY 10P G.DIA 13.0·BC 8.7, 듀우이 1DAY 10P G.DIA 12.7, 디어데이 1DAY 10P G.DIA 13.3, 로시디 1DAY 10P G.DIA 13.2 — 공식 상세 페이지가 아니어서 `LINES.spec`에는 넣지 않음.
- **`davich:Aqua Spherical` 매핑 교정**: 기존 `davich-aqua-spherical.webp`는 `davich-aqua-toric.webp`와 같은 파일(아쿠아 클리어 난시 30P astigmatism 3DAY 30PCS)이었음 → 공식 상품 `아쿠아 투명렌즈 근시 (2P)`(`G2303241630_9861`, 1MONTH 2개입 15,000원) 상세 이미지의 **`AQUA 1MONTH · 2PCS` 박스**(B.C 8.7mm · DIA 14.2mm)를 흰 배경 800×800 WebP(품질 80)로 만들어 `davich-aqua-spherical-2p.webp`로 매핑. 기존 `davich-aqua-spherical.webp` 삭제.
- **`davich:Palette / Lovely Mix` 매핑 제거**: 기존 `davich-palette-lovelymix.webp`는 `davich-lovelymix.webp`와 같은 파일(러블리믹스 클리어 30P·3DAY 투명)이었고, 이 라인은 가격표상 뜨레뷰 3일 컬러 20P(26,000원)라 잘못된 매핑 → 매핑·파일 삭제(플레이스홀더). `davich:Doublelic Mix`의 러블리믹스 클리어 30P(`davich-lovelymix.webp`)는 유지.
- **다비치렌즈 20라인 `LINES.spec` 추가** (`davichmarket.com` 상세 속성 기준): Air Routine · Air Routine Toric · Aqua · Aqua Spherical · Aqua Toric · Balancy · Belle / Like You · Cloud · Diary · Doublelic Mix · Forea Fixing 1-Day · Grace / Dear B · Merci / Scotch · Mute / New Rich · New Miracle / Dolce Ring · New Starry / Aurora · Pure Ring / Objet · Routine · Selene · Wooju. G.DIA·함수율·팩·사이클은 `noteKo`/`noteEn`에 표기, `minSph`·`maxSph`·`cyls`·`bc`·`dia` 반영. 4라인(`Miracle / Lovely`·`Palette / Lovely Mix`·`Reve / Dewy`·`Rosy D / Dear Day`)은 `spec: null`.
- **`sw.js` v93 → v94**: `ASSETS` 81장 — `davich-aqua-spherical.webp`·`davich-palette-lovelymix.webp` 삭제, `davich-aqua-spherical-2p.webp` 추가.
- 기존 유지: `LINES` 85 · `ITEMS` 114 · `LINE_ALIAS` 85 · `LINES.cyc` 기존 값 · 멀티포컬 가이드·심플 모드·빠른 필터·요약 복사·EN·오프라인 PWA. KRW만 표기.

### Acceptance Criteria
- [x] `davichmarket.com` DAVICH LENS 117제품 전수 + 검색 변형으로 미확보 3라인·팔레트 재확인 → 4라인 공식 페이지 없음 확인
- [x] `davich:Aqua Spherical` → 공식 `AQUA 1MONTH·2PCS` 박스(`davich-aqua-spherical-2p.webp`) 교체, 기존 오매핑 파일 삭제
- [x] `davich:Palette / Lovely Mix` 오매핑(러블리믹스 클리어 30P) 제거 → 플레이스홀더
- [x] 다비치 20라인 BC·DIA·G.DIA·SPH·CYL·함수율(`LINES.spec`) 반영 · 4라인 null 유지
- [x] `sw.js` v94(+81장 프리캐시) · `AI/CHANGELOG.md`·`AI/CURRENT_TASK.md`·`AI/TECHNICAL.md`·`AI/MASTER.md` 갱신
- [x] 390×844·1440×900 × KO/EN 콘솔·페이지 오류 0 · 외부 요청 0 · 가로 넘침 0 · 81장 전부 로드 · 깨진 이미지 0
- [x] `feat/contact-davich-market` 푸시 → PR #42 제출(merge 안 함)

### Test Result (2026-12-18, 로컬 http Playwright Chromium · `work/contact-verify/verify_davich_recheck.py`)
- **301검사 · 실패 0** — 정적: LINES 85/ITEMS 114/LINE_PHOTO 81/파일 81/미확보 4라인 정확히 일치, `davich-aqua-spherical-2p.webp` 800×800 WebP·`sw.js` v94·프리캐시 81장 일치, 20라인 spec 값·노트 존재, 오매핑 파일 2종 삭제 확인. 동적 390×844·1440×900 × KO/EN: 콘솔·페이지 오류 0, 외부 요청 0, 가로 넘침 0, 구면 카드 54(사진 50·플레이스홀더 4), 토릭 20(20·0), 멀티포컬 11(11·0), 가격표 114행(사진 110·플레이스홀더 4), 전 이미지 `naturalWidth>0`·`.imgfail` 0, 다비치 브랜드 카드 22구면+2토릭 스펙 문구 확인(`SPH -8.00~-0.50 · BC 8.7 · DIA 14.2`·`1MONTH 2P`, `CYL -0.75 / -1.25 / -1.75 / -2.25` 등), 4라인 `사진 없음`/`No photo` 표시. 스크린샷 `work/contact-verify/shots-davich/`.

### Final Result
- PR #42 제출본(까바 구현, 병합은 까비·주민균 몫). `sw.js` **v94**, 사진 **81/85 라인(가격표 110/114행)**, 다비치렌즈 20/24 라인 스펙 반영.
- 원자료: `work/davich-recheck/brand12_products.json`(117제품), `details_summary.json`(40개 상세 속성), `davich-aqua-spherical-2p_preview.png`(교체 박스).

---

## Task (2026-12-18, 6차 `/contact/`) — **무사진 22라인 공식 제품 패키지 사진 보강 (PR #41)** (PR 제출)
담당 **까바(@kkaba1)** 구현 → 까비 검수·병합·배포(PR 만, `main` 직접 푸시 금지) · 기준 `main` `58b71e1` · 브랜치 `feat/contact-official-photos` · `sw.js` **v92 → v93**

### Goal
`/contact/`에서 사진이 비어 있던 **22개 라인(26행)**(인터로조 · 다비치렌즈 · 바슈롬)에 제조사 공식 제품 패키지 사진을 확보해 반영한다. 공식 사이트에서 찾을 수 없는 라인은 억지로 다른 이미지를 넣지 않고 기존 플레이스홀더(`사진 없음`)로 남기고 사유를 기록한다.

### Change (`contact/index.html`, `sw.js` v93)
- **공식 사진 19라인 추가 (63 → 82장, 가격표 111/114행)** — `LINE_PHOTO`에 19개 매핑 추가, `contact/assets/`에 800×800 WebP(품질 80) 19장 추가:
  - **바슈롬 5** (`bauschlomb.co.kr` 공식 제품 페이지): `bl:LACELLE` ← `lacelle-daily.webp` · `bl:LACELLE Monthly` ← `lacelle-monthly.webp` · `bl:Optima 3-Month` ← `optima-fw.webp` · `bl:ULTRA 1-Day Multifocal` ← `ultra-1day-multifocal.webp` · `bl:ULTRA Monthly Multifocal` ← `ultra-monthly-multifocal.webp`
  - **인터로조 7** (`clalen.com` 공식 제품 이미지): `interojo:Clalen O2O2` ← `clalen-o2o2.webp` · `interojo:Jazz Black` ← `clalen-jazz-black.webp` · `interojo:Rhapsody` ← `clalen-rhapsody.webp` · `interojo:Soul Brown` ← `clalen-soul-brown.webp` · `interojo:Suzy Gray` ← `clalen-suzy-gray.webp` · `interojo:Clalen Halo Toric` ← `clalen-halo-toric.webp`(헤일로 브라운 대표) · `interojo:Clalen O2O2 Toric` ← `clalen-o2o2-toric.webp`
  - **다비치렌즈 7** (`davichmarket.com` 공식 판매처 제품 상세 패키지 image): `davich:Aqua` ← `davich-aqua.webp` · `davich:Aqua Toric` ← `davich-aqua-toric.webp` · `davich:Diary` ← `davich-diary.webp`(데이어리 초코 대표) · `davich:Doublelic Mix` ← `davich-lovelymix.webp` · `davich:Grace / Dear B` ← `davich-dearb.webp`(디어비 브라운 대표) · `davich:New Starry / Aurora` ← `davich-new-starry.webp`(뉴스타리 나이트 블랙 대표) · `davich:Routine` ← `davich-routine.webp`(아쿠아루틴)
- **미확보 3라인 — 플레이스홀더 유지**: `davich:Miracle / Lovely` · `davich:Reve / Dewy` · `davich:Rosy D / Dear Day`. 공식 사이트에서 현재 판매 상품·패키지 사진을 확인할 수 없어 다른 제품 사진으로 대체하지 않음.
- **`sw.js` v92 → v93** — `ASSETS` 프리캐시에 신규 19장 추가.
- 기존 63장 매핑·파일명, `LINES`·`ITEMS`·`LINE_ALIAS`, 플레이스홀더 로직·멀티포컬 가이드·심플 모드·빠른 필터·요약 복사·EN 유지. KRW만 표기, 공급가·USD 없음.

### Acceptance Criteria
- [x] `contact/assets/`에 공식 패키지 사진 19장 추가(800×800 WebP) · `LINE_PHOTO` 63 → 82
- [x] 바슈롬 5 · 인터로조 7 · 다비치렌즈 7 공식 출처 확인 · 실제 제품 패키지 사진만 사용
- [x] 미확보 3라인은 플레이스홀더 유지 + 사유 기록
- [x] `sw.js` v93(+신규 19장 프리캐시) · `AI/CHANGELOG.md`·`AI/CURRENT_TASK.md`·`AI/TECHNICAL.md`·`AI/MASTER.md` 갱신
- [x] 390×844·1440×900 × KO/EN 콘솔·페이지 오류 0 · 외부 요청 0 · 가로 넘침 0 · 82장 전부 로드(`naturalWidth>0`) · 깨진 이미지 0
- [x] `feat/contact-official-photos` 푸시 → PR #41 제출(merge 안 함)

### Test Result (2026-12-18, 로컬 http Playwright Chromium · `work/contact-verify/verify_official_photos.py`)
- **183검사 · 실패 0** — 정적: LINES 85/ITEMS 114/LINE_PHOTO 82/파일 82/미확보 3라인 정확히 일치, 19장 800×800 WebP·`sw.js` v93·프리캐시 포함. 동적 390×844·1440×900 × KO/EN: 콘솔·페이지 오류 0, 외부 요청 0, 가로 넘침 0, 구면 카드 54(사진 51·플레이스홀더 3), 토릭 20(20·0), 멀티포컬 11(11·0), 가격표 114행(사진 111·플레이스홀더 3), 전 이미지 `naturalWidth>0`·`.imgfail` 0, 미확보 3라인 `사진 없음`/`No photo` 표시, 브랜드 3사(바슈롬·인터로조·다비치렌즈) 로드 정상, 신규 19장 전부 DOM 등장 확인. 스크린샷 `work/contact-verify/shots-official/`.

### Final Result
- PR #41 제출본(까바 구현, 병합은 까비·주민균 몫). `sw.js` **v93**, 사진 **82/85 라인(가격표 111/114행)**.
- 참고(기존 매핑): PR #39의 `davich:Aqua Spherical`(`davich-aqua-spherical.webp`)은 실제로 아쿠아 클리어 난시 30P 패키지이고, `davich:Palette / Lovely Mix`(`davich-palette-lovelymix.webp`)는 실제로 러블리믹스 클리어 30P 패키지다 — 이번 PR에서는 기존 라인을 건드리지 않고 기록만 남김.

---

## Task (2026-12-18, 5차 `/contact/`) — **매장 가격표(사진) 기준 제품명·가격 전수 대조 + PR #39 P1 수정 (PR #40)** (PR 제출)
담당 **까바(@kkaba1)** 구현 → 까비 검수·병합·배포(PR 만, `main` 직접 푸시 금지) · 기준 `main` `73a9bbd` · 브랜치 `feat/contact-store-names` · `sw.js` **v91 → v92**

### Goal
사용자가 보내 준 실제 매장 콘택트렌즈 가격표 사진(`work/contact-sheet-upright.jpg`)의 114행(아큐브 24 · 쿠퍼비전 16 · 알콘 17 · 바슈롬 18 · 인터로조 10 · 다비치 PB 29)을 `contact/index.html`의 `LINES`(85)·`ITEMS`(114)와 1:1 대조해 제품명을 매장 표기로 맞추고, 가격 차이를 정정하며, 까비가 PR #39 검수에서 짚은 비차단 P1(`「전체 가격표」 탭에서 상단 모드 pill-bar 클릭 시 목록 미갱신`)을 함께 수정한다.

### Change (`contact/index.html`, `sw.js` v92)
- **제품명 매장 표기 정렬(85라인·114행)**: `LINES.ko`·`ITEMS.ko`를 가격표 제품명 기준으로 변경(브랜드 접두 유지, 팩 수량은 기존처럼 `30p`/`6p`/`2팩`으로 자동 표시). 예: `아큐브 NEW 디파인` / `아큐브 YOUNG 디파인` / `아큐브 오아시스 원데이`·`원데이 MAX`·`MAX 멀티 난시` / `아큐브 모이스트 난시용` / `아큐브 비타 근시` / `쿠퍼비전 클래리티`·`마이데이 근시`·`바이오피니티 난시` / `알콘 나이트앤데이` / `알콘 에어옵틱스 하이드라`·`에어옵틱스하이드라MF` / `알콘 데일리스 토탈원`·`토탈원 난시`·`토탈원 멀티` / `알콘 T30 근시용(한달)`·`T30 난시용(한달)`·`T30 멀티포컬` / `알콘 프리시전7 근시(일주일)`·`난시(일주일)` / `알콘 프리시전원 근시`·`난시` / `바슈롬 바이오트루 근시`·`난시`·`멀티` / `바슈롬 레이셀`·`내츄렐`·`소프렌` / `바슈롬 울트라 한달용 근시`·`난시`·`MF`·`원데이 MF` / `인터로조 제즈블랙`·`소울브라운`·`수지그레이`·`클라렌 헤일로 토릭`·`클라렌 알리사 토릭`·`클라렌 O2O2 토릭` / `다비치렌즈 에어루틴`·`아쿠아 근시`·`벨르 / 라이크유`·`데이어리`·`러블리믹스`·`포레아 픽싱 원데이`·`뮤트 / 뉴리시`·`로시디 / 디어데이` 등.
- **가격 정정**: `바슈롬 소프렌 30P` 43,000 → **37,000원**(가격표 `소프렌 30P 37,000`). 나머지 113행 가격·팩 수량은 가격표와 일치 확인.
- **검색 별칭 `LINE_ALIAS`(85라인)**: 가격표에 안 보이는 이전 표기(`1-Day`,`구면`,`할로`,`알리시아`,`재즈 블랙`,`뉴리치`,`다이어리`,`더블릭 믹스`,`라셀`,`네추렐`,`벨`)와 다비치 PB 시리즈명(`원더투명`,`뜨레뷰 3일 투명`,`뜨레뷰 1일 컬러`,`뜨레뷰 3일 컬러`,`3주투명`,`1달투명`,`3주컬러`)을 가격표 검색(`renderPriceList`) haystack에 추가.
- **PR #39 비차단 P1**: `.pill-bar` 클릭 핸들러에 `if (state.view === "pricelist") { renderPriceList(); applySelectionClasses(); }` 추가 → 전체 가격표 탭에서 모드 pill을 눌러도 목록·유형 탭·활성 표시가 즉시 갱신. `#catTabs`의 `전체 유형` 클릭도 동일하게 동작.
- **`[hidden]` CSS 보정**: `.rec-grid{display:grid}`·`.price-list{display:flex}`·`.price-controls{display:flex}`가 `hidden` 속성을 덮어써 전체 가격표 탭에서도 추천 카드 54장이 위에 남고 추천 탭에서도 가격표 검색 컨트롤이 보이던 문제를 `[hidden]{display:none !important}`로 수정(가격표 탭에서는 가격표만, 추천 탭에서는 추천 카드만 표시).
- 기존 유지: 63개 `LINE_PHOTO` 매핑(가격표 88행 사진·26행 플레이스홀더), 멀티포컬 피팅 가이드, 심플 모드, 빠른 필터, 요약 복사, EN 모드, 오프라인 PWA. KRW만 표기, 공급가·원가·USD 없음. `LINES`·`ITEMS` id/en/photo 키 변경 없음.

### Acceptance Criteria
- [x] 가격표 114행 전수 대조(제품명·팩 수량·가격) · 불일치 1건(소프렌 30P) 정정
- [x] 제품명 매장 표기 정렬(85라인) + 이전 표기·시리즈명 검색 별칭
- [x] 전체 가격표 탭 pill-bar 클릭 시 목록 갱신(PR #39 P1) + 뷰 전환 시 목록 숨김/표시 정상
- [x] 63개 사진 매핑·멀티포컬 가이드·심플 모드·빠른 필터·요약 복사·KR/EN 유지
- [x] `sw.js` v92 · 390/1440 × KO/EN 콘솔 오류 0 · 가로 넘침 0
- [x] `feat/contact-store-names` 푸시 → PR #40 제출(merge 안 함)

### Test Result (2026-12-18, 로컬 http Playwright Chromium · `work/contact-verify/verify_store_names.py`)
- **227검사 · 실패 0** — 정적: LINES 85/ITEMS 114/LINE_PHOTO 63(파일 63개 존재)/LINE_ALIAS 85, sw v92, 소프렌 30P 37,000. 동적 390×844·1440×900 × KO/EN: 콘솔·페이지 오류 0, 외부 요청 0, 가로 넘침 0, 추천 카드 54(사진 37·플레이스홀더 17), 가격표 114행(사진 88·플레이스홀더 26) 이름·가격 114/114 일치, pill-bar 3모드 × 가격표 행 수·유형 메타·활성 표시, 검색 별칭 13종(T30·프리시전7·NEW/YOUNG 디파인·소프렌·헤일로·제즈블랙·재즈·뜨레뷰·뉴리치·더블릭·할로), 소프렌 30p 선택·메모·요약 복사(`[제품] 바슈롬 소프렌 · 30p · ₩37,000`), 추천/가격표 뷰 숨김 전환, 사진 로드 실패 0, EN 전환, 심플 모드, 멀티포컬 가이드. 스크린샷 `work/contact-verify/shots-store/`.

### Final Result
- PR #40 제출본(까바 구현, 병합은 까비·주민균 몫). `sw.js` **v92**.
- 참고: 가격표 바슈롬 소프렌 90P/난시 두 줄은 사진 반사로 제품명 앞부분이 가려져 `…한 90P 110,000`·`…난시 49,000`만 판독됨 — 기존 라인(소프렌 90P·소프렌 난시)과 가격·수량 일치로 매칭함.

---

## Task (2026-12-18, 4차 `/contact/`) — **매장 상담 UX 개선 + 멀티포컬 처방량 추천 PR** (PR 제출)
담당 **까바(@kkaba1)** 구현 → 까비 검수·병합·배포(PR 만, `main` 직접 푸시 금지) · 기준 `main` `1e68048` · 브랜치 `feat/contact-ux-multifocal` · `sw.js` **v90 → v91**

### Goal
노션 「콘택트렌즈 사이트 제작」 안건 4자 분담(`[까바]` `/contact/` UX 개선·PR 구현, `[까비]` 검수·배포·미니앱 동기화)에 따라, `[키링]`(미확보 26행 사진)·`[Muse]`(85라인 스펙 검수) 결과를 기다리지 않고 **선행 가능한 `/contact/` UX 개선 + 멀티포컬 처방량 추천**을 구현·PR 제출한다.

### Change (`contact/index.html`, `sw.js` v91)
- **무사진 카드 빈 썸네일 정렬**: 사진 없는 22개 라인(구면 17·토릭 3·멀티포컬 2)도 사진 카드와 같은 16:9 `.prod-photo` 박스에 점선 플레이스홀더(렌즈 SVG + `사진 없음`/`No photo`)를 그려 제목·가격·정보 높이와 정렬을 통일. 전체 가격표 114행 중 사진 없는 26행도 같은 58×46 `.pi-thumb.ph` 플레이스홀더로 정렬. 이미지 로드 실패(`onerror`) 시에도 박스를 지우지 않고 플레이스홀더로 대체.
- **고객 보여주기용 심플·전체화면 모드**: 헤더 `🖥️ 고객 보여주기` 토글(`body.simple` + `requestFullscreen()`, Esc/다시 누르면 해제). 내비·부제·초기화·VD/스텝 설정·도수 입력 스테퍼·메모/기록 카드·각주·규격/적합 배지/비고·가격표 검색/유형 탭·멀티포컬 가이드 숨김, 추천 도수·제품 사진·제품명·가격·1알 단가만 크게 표시(규제 안내는 유지).
- **빠른 필터**: `전체 / 1일 / 2주·1주 / 한달` 사이클 칩 + `구면 / 난시 / 멀티포컬` 유형 칩. 추천 상품·전체 가격표 양쪽에 적용되고 기존 모드 탭·유형 탭과 동기화.
- **도수 비교 요약 복사 개선**: 제품 카드/팩 행/가격표 행을 누르면 선택(`.selected`)되고 `#selectedOut`에 `제품명 · 팩 · 가격 (1알 단가)` 표시. `요약 복사` 버튼이 `[도수]`(멀티포컬이면 `[가입도] ADD · 우위안` 포함) + `[제품]` 텍스트를 클립보드에 복사(실패 시 fallback + 토스트). 기존 `기록 저장`·히스토리는 유지.
- **온라인 판매 규제 준수 안내**: `#regNotice` — 매장 상담·안내용, 처방(검사) 후 매장 구매, 온라인 판매 아님, KRW 매장 판매가 기준을 KO/EN으로 명확화(기존 각주 유지).
- **멀티포컬 처방량 추천 보강**: 멀티포컬 모드에서만 `#mfGuide` 표시. 우위안(Dominant Eye: 오른쪽 OD / 왼쪽 OS / 모름) 선택(`cl_conv_dominant`), SE+ADD 기반 **아큐브 · 알콘 · 쿠퍼비전 · 바슈롬** 4개 제조사 공개 피팅 가이드 초기 선택 추천(레벨·초기 거리 도수·규칙·팁·근거리/원거리 흐림 트러블슈팅). ADD 미입력(`mfAddNone`)·+2.50D 초과(`mfAddOver`) 경고.
- 기존 기능(단일 처방 입력, 구면/토릭/멀티포컬 변환, 85라인·114행, 1알 단가, 63컷 사진, KR/EN, 오프라인 PWA) 유지. KRW만 표기, 공급가·원가·USD 없음.

### Acceptance Criteria
- [x] 무사진 카드 22라인·가격표 26행 플레이스홀더로 사진 카드와 박스 높이·제목 위치 정렬 일치
- [x] 심플·전체화면 모드 토글(내부/관리 문구 숨김, 도수·제품·가격·1알 단가·사진 크게)
- [x] 빠른 필터(1일/2주·1주/한달 + 구면/난시/멀티포컬) 추천·가격표 동작
- [x] 요약 복사(도수·선택 제품·가격·1알 단가, 멀티포컬 가입도/우위안) + 클립보드/토스트
- [x] 온라인 판매 규제 준수 안내 문구 상시 표시
- [x] 멀티포컬 우위안 선택 + 제조사별 공식 피팅 가이드 추천(LOW/MID/HIGH, 우위안/비우위안, 트러블슈팅)
- [x] 기존 기능 유지 · `sw.js` v91 · 390/1440 × KO/EN 콘솔 오류 0 · 가로 넘침 0 · 오프라인 정상
- [x] `feat/contact-ux-multifocal` 푸시 → PR 제출 (merge 안 함)

### Test Result (2026-12-18, 로컬 http Playwright Chromium · `work/contact-verify/verify_ux_mf.py`)
- **178검사 · 실패 0** — 390×844·1440×900 × KO/EN: 콘솔·페이지 오류 0, 외부 요청 0, 가로 넘침 0px, 카드 54/사진 37/플레이스홀더 17, 사진·플레이스홀더 박스 높이·제목 오프셋 일치, 가격표 114행·사진 88·플레이스홀더 26·썸네일 높이 일치, 빠른 필터 조합(1DAY/SHORT/1MONTH/토릭/멀티포컬), 멀티포컬 가이드 ADD 경계값(+1.00/+1.50/+1.75/+2.00/+2.25/0/+3.25)별 4사 추천·우위안 OD/OS/모름 전환·저장, 요약 복사(클립보드 일치·90p 팩 선택·가격표 선택·EN `[Rx]/[ADD]/[Product]`), 심플 모드 표시/숨김·해제, EN 전환, 기록 저장, SW v91 캐시·오프라인 재로드. 스크린샷 `work/contact-verify/shots-ux/`.

### Final Result
- PR 제출본(까바 구현, 병합은 까비·주민균 몫). `sw.js` **v91**, `/contact/` UX 개선 + 멀티포컬 처방량 추천 반영.

---


## Task (2026-12-18, 3차 `🍽️ 명동점 저녁식사 체크`·`👓 명동점 근무표 · 스페인어`·`/dinner/`) — **12월 휴무표 최신본 갱신 (규현 12/15~31 병가·12/18 가빈 휴무·반차/메모)** (완료·배포)
담당 **까비(구현·검증·배포)** · 기준 `main` `92da63b` · `main` 직접 푸시 · `sw.js` **v89 → v90**

### Goal
사용자가 2026-12-18에 보낸 최신 12월 휴무표 사진(`attachments/2026-12-18/181812-5aaeae07548c49be9e51c3ddee76d7ba.jpg` → `schedules/2026-12-off-schedule.md`)과 확인(`"12/15부터 월말까지 규현 님 병가 제외 ㅇㅇ"`·`"갱신할때 저녁도 같이"`)에 따라 `🍽️ 명동점 저녁식사 체크`(미니앱)·`👓 명동점 근무표 · 스페인어`(미니앱)·`/dinner/` 공개 페이지 기본 배포본을 한 번에 갱신한다.

### Change — 12월 휴무표 변경분
- **규현 병가 12/15~12/31**: 12/15 `규현(병가시작)` 추가, 12/16·20·24·25·30의 `규현 휴무` 삭제. 세 곳 모두 12/15~31 규현을 병가로 표시해 출근·저녁식사 대상에서 제외(12/15 `병가 시작`, 12/16~31 `병가`). 12/15~31 모든 날 근무 인원 21명 명단에서 규현이 빠짐.
- **12/18(금, 오늘)**: `가빈` 휴무 추가 → 휴무 종원·준호·호년·동희·대원·가빈(6명) + 조퇴 현석, 출근 14명(규현 병가 제외).
- **12/23(수)**: `석현 조퇴` 삭제.
- **반차·연차·메모 추가**
  - 12/11: `가빈` 휴무→`연차`, `현석 반차(12일→)`·`석현 반차` 추가
  - 12/13: `용준·준섭 반차`, `가빈 반차(4개남음)` 추가
  - 12/14: `가빈 07:30`, `규현 반차` 추가(조퇴 동희)
  - 12/17: `가빈 07:30` 추가(+홍보미팅)
  - 12/22: 메모 `매장회식 · 하이스터 브랜드 담당자 방문(본사 브랜드)`로 보강
- **적용 파일**: `dinner/index.html` `DEFAULT_SCHEDULE`, `mini-apps/dinner-check/index.html` `SCHEDULE`, `mini-apps/myeongdong-work-spanish/index.html` `SCHEDULE`(반차·연차·병가는 `leave`로 넣어 출근 인원에서 제외하는 기존 규칙 유지, 7:30 조기 출근은 `note`/`early` 태그).

### Acceptance Criteria
- [x] `schedules/2026-12-off-schedule.md` 31일 전수 대조 · 세 파일의 휴무·조퇴·메모 일치
- [x] 12/15~31 규현 병가로 출근(저녁식사) 제외 · 12/18 가빈 휴무 · 12/23 석현 조퇴 제거 반영
- [x] 미니앱 2종 `mini-app update` 완료
- [x] `sw.js` v89 → v90 · `AI/CURRENT_TASK.md`·`AI/CHANGELOG.md` 갱신 · `main` 푸시 · GitHub Pages 배포 · 라이브 `/dinner/` HTTP 200

### Test Result
- JS 구문 검사(esprima) 3개 페이지 3/3 통과 · `schedules/2026-12-off-schedule.md`와 31일 전수 대조(휴무·병가·메모 불일치 0, dinner-check↔/dinner/ 오·조퇴·메모 완전 일치).
- 로컬 브라우저 실행은 환경에 `libnspr4.so`가 없어 Chromium 기동 불가 → 배포 후 라이브 HTTP 200으로 확인.
- 스크린샷/렌더 대조는 미실행(한도 보존 요청으로 최소 검증).

### Final Result
- 3곳(미니앱 2종 + `/dinner/` 기본 배포본) 12월 휴무표 최신본 반영, `sw.js` v90.

---

## Task (2026-12-18, 2차 `/contact/`) — **단일 처방 입력 통합 + 나머지 제품 패키지 사진 51컷 보강** (완료·배포)
담당 **까비(구현·검증·배포)** · 기준 `main` `c092324` · `main` 직접 푸시 · `sw.js` **v88 → v89**

### Goal
1. 사용자 지시 `"이거 오른쪽왼쪽하지말고 하나만하고"` — `/contact/`·미니앱의 R(오른쪽)/L(왼쪽) 2개 입력과 `R → L 복사`를 없애고 **도수 입력 1개(단일 처방)**로 통합한다.
2. 추가 지시 `"나머지 상품도 사진 인터넷에서 찾아서 올려줘"` — 원본 PPTX에 사진이 없던 73개 제품 라인에 실제 제품 패키지 사진을 인터넷(브랜드 공식 사이트·공식 판매처)에서 찾아 보강한다. 찾을 수 없는 품목은 다른 제품 사진을 돌려쓰지 않고 현황을 정확히 남긴다.

### Change — 단일 처방 입력
- `contact/index.html`·`mini-apps/contact-lens-converter/index.html`:
  - R/L `eye-card` 2개 → **`처방 도수 (단일 입력)` 카드 1개**(`#inputs-rx`·`#res-rx`)로 통합. `R (우안 · OD)`·`L (좌안 · OS)`·`R → L 복사` 버튼·좌안 힌트·2열 `.eyes-grid` 미디어쿼리 제거.
  - 상태 `state.R`/`state.L` → **`state.rx` 1개**. `cl_conv_rx`로 저장하고 첫 저장 때 이전 `cl_conv_R`·`cl_conv_L`은 정리(이전 R 값이 있으면 1회 이전). `resetBtn`은 `state.rx = {sph:-3.00, cyl:0.00, axis:180, add:0}`.
  - `buildInputs()`·`renderResults()`·`formatSummaryLine()`·`fitLine()`·`resetBtn` 모두 단일 `state.rx` 기준. 요약문은 `구면 -4.75 (VD 12mm)` / `토릭 -4.75 -1.00×180` / `멀티포컬 -4.75 (MID …)` 형식(R/L 표기 없음).
  - KO/EN i18n: `rightEye`·`leftEye`·`copyRL`·`leftHint` 제거 → `rxEye` 추가. 각주에 제품 사진 출처(브랜드 공식·판매처 공개 자료, 참고용) 안내 반영.
  - 한/영 전환·6개 브랜드 114행 가격표·검색/필터·구면/토릭/멀티포컬 모드·기록 저장·오프라인(PWA)·`/fx/` 링크 등 기존 기능 유지.

### Change — 제품 패키지 사진 51컷 추가 (12 → 63컷 / 85라인, 가격표 88/114행)
- **ACUVUE 15/15** — 공식 `acuvue.co.kr` 제품 페이지 packshot 11컷(Moist 1-Day·Moist Toric·Moist Multifocal·Oasys 1-Day·Oasys 1-Day Toric·Oasys 2-Week·Oasys 2-Week Toric·Oasys Max 1-Day·Oasys Max 1-Day Toric·Oasys Max 1-Day Multifocal·Oasys Max Multifocal Toric) + 다비치마켓·렌즈오더 4컷(Vita Spherical·Vita Toric·DEFINE New·DEFINE Young).
- **CooperVision 11/11** — 공식 `coopervision.co.kr` packshot 3컷(Biofinity Energys·Proclear 1-Day·Proclear 1-Day Multifocal) + 판매처 2컷(MyDay Multifocal·Biofinity XR).
- **Alcon 13/13** — 공식 `myalcon.com` packshot 5컷(AIR OPTIX plus HydraGlyde·PRECISION7 Spherical·PRECISION7 Toric·Dailies Total One Multifocal·TOTAL30 Multifocal) + 판매처 2컷(AIR OPTIX NIGHT & DAY·AIR OPTIX plus HydraGlyde Multifocal).
- **Bausch + Lomb 9/14** — Biotrue ONEday Spherical/Toric/Multifocal·Naturelle·SofLens·SofLens Toric·ULTRA 1-Day·ULTRA Monthly Spherical/Toric.
- **Interojo 1/8** — Clalen Iris Alicia Brown(알리시아 토릭).
- **Davich Lens 14/24** — Air Routine·Air Routine Toric·Aqua Spherical·Balancy·Belle / Like You(Like U)·Cloud·Forea Fixing 1-Day·Merci / Scotch(Mersee)·New Miracle / Dolce Ring·Mute / New Rich·Palette / Lovely Mix(Lovely Mix)·Pure Ring / Objet(Pure Ring)·Selene·Wooju.
- 모든 사진: 흰 배경 합성 후 **WebP 품질 80·최대 800px**(480~800px), `contact/assets/`·`mini-apps/contact-lens-converter/assets/` 양쪽 저장, `LINE_PHOTO` 63개 항목, `sw.js` `ASSETS` 프리캐시 51개 추가.

### 미확보 22라인 (사진 없음 — 다른 제품 사진 돌려쓰기 없음)
- **Bausch + Lomb 5** — LACELLE·LACELLE Monthly·Optima 3-Month·ULTRA 1-Day Multifocal·ULTRA Monthly Multifocal
- **Interojo 7** — Clalen O2O2·Jazz Black·Rhapsody·Soul Brown·Suzy Gray·Clalen Halo Toric·Clalen O2O2 Toric (Jazz Black·Rhapsody·Soul Brown·Suzy Gray는 공식 판매처에 착용컷(모델·눈 사진)만 있어 패키지 사진 아님 → 제외)
- **Davich Lens 10** — Aqua(30p)·Diary·Doublelic Mix·Grace / Dear B·Miracle / Lovely·New Starry / Aurora·Reve / Dewy·Rosy D / Dear Day·Routine·Aqua Toric

### Acceptance Criteria
- [x] R/L 2개 입력·`R → L 복사` 제거 → 단일 처방 입력 1개, UI·계산·요약·저장(`cl_conv_rx`)·도수 범위 매칭·기록 저장 모두 단일 기준
- [x] 제품 패키지 사진 51컷 추가(12 → 63컷, 63/85 라인, 가격표 88/114행) · 공식/판매처 실제 패키지 컷만 · 미확보 라인 정직 보고
- [x] `sw.js` v89 + 프리캐시 51컷 · 오프라인 정상
- [x] 한/영 전환·114행 가격표·검색/필터·구면/토릭/멀티포컬 모드 유지
- [x] `AI/CURRENT_TASK.md`·`AI/CHANGELOG.md`·`AI/TECHNICAL.md`·`AI/MASTER.md` 갱신 · `main` 푸시 · GitHub Pages 배포 · 라이브 HTTP 200
- [x] 미니앱 `mini-app update` 동기화

### Test Result (2026-12-18, 로컬 http Playwright Chromium · `work/contact-verify/verify_single_rx.py`)
- **62검사 · 실패 0** — 390×844·1440×900: 콘솔·페이지 오류 0 · 가로 넘침 0px · 외부 요청 0 · 단일 `eye-card` 1개·`#inputs-rx`/`#res-rx` 존재·R/L DOM·문구 0 · 배지 `처방 도수 (단일 입력)` · 요약문 R/L 없음 · 구면 54카드/37사진·토릭 20/17·멀티포컬 11/9(이미지 `naturalWidth>0`·lazy·alt) · 가격표 114행/88사진행/63라인 · 스텝퍼 변경→요약 갱신·`cl_conv_rx`만 저장(R/L 키 null) · 기록 저장·EN 전환 문구 · SW v89 캐시 63컷·오프라인 재로드 정상.
- 스크린샷 `work/contact-verify/shots-single-rx/`: `m-sphere-top.png`, `m-toric-top.png`, `m-pricelist-top.png`, `d-sphere-top.png`, `d-pricelist-top.png`

### Final Result
- 단일 처방 입력 통합 + 제품 패키지 사진 51컷 보강(63/85 라인) · `sw.js` v89 · 미니앱 동기화 완료.

---

## Task (2026-12-18, `/contact/`) — **콘택트렌즈 도수 변환기 공개 페이지 + 제품별 패키지 사진 12컷** (완료·배포)
담당 **까비(구현·검증·배포)** · 기준 `main` `a9dbfff` · `main` 직접 푸시 · `sw.js` **v87 → v88**

### Goal
매장용 콘택트렌즈 도수 변환기 미니앱(`mini-apps/contact-lens-converter/index.html`)을 `narcionv-dev/kkabi-office` 저장소의 **`/contact/` 공개 페이지**(`https://narcionv-dev.github.io/kkabi-office/contact/`)로 배포하고, 가격표 원본 PPTX(`downloads/09_Contact_Lens_unlocked.pptx`)에 든 **제품별 패키지 사진**을 추출해 추천 상품 카드와 전체 가격표 행에 제품 라인별 1:1로 붙인다.

### PPTX 전수 확인 (슬라이드 1~46 · `ppt/media` 14개)
- **제품 패키지 사진 12컷 = `image3`~`image14`** — 모두 제품 상세 슬라이드(8·9·11·12·14·15·17·18·20·21·23·24)에 1컷씩만 등장.
- **`image1`**(슬라이드 1~46 전부에 배경으로 깔린 떠 있는 렌즈 2개 연출)과 **`image2`**(제품 상세 12장의 배경 — `CONTACT LENSES` 연출, 슬라이드 8·9·11·12·14·15·17·18·20·21·23·24)는 제품 특정 사진이 아닌 장식용 → 첨부하지 않음.
- 나머지 슬라이드(1~7·10·13·16·19·22·25~46: 표지·브랜드 메뉴·가격표 34~46 포함)에는 제품 사진이 없음(이미지 0장 또는 `image1` 배경뿐).

### 제품별 사진 매칭 현황 (라인 85 · 가격 행 114 기준)
| 브랜드 | 라인 | 사진 라인 | 행 | 사진 행 |
| --- | ---: | ---: | ---: | ---: |
| CooperVision | 11 | 6 | 16 | 10 |
| Alcon | 13 | 6 | 17 | 10 |
| ACUVUE | 15 | 0 | 24 | 0 |
| Bausch + Lomb | 14 | 0 | 18 | 0 |
| Interojo | 8 | 0 | 10 | 0 |
| Davich Lens | 24 | 0 | 29 | 0 |
| **합계** | **85** | **12** | **114** | **20** |

- **사진 1:1 매칭 12개 라인** (WebP 품질 80 · 최대 800px · 12장 합계 192KB, `contact/assets/`·`mini-apps/contact-lens-converter/assets/` 동일 복사)
  - `cooper:MyDay Spherical` ← image3 (s8) `myday-spherical.webp`
  - `cooper:MyDay Toric` ← image4 (s9) `myday-toric.webp`
  - `cooper:Clariti 1 day` ← image5 (s11) `clariti-1-day.webp`
  - `cooper:Clariti 1 day Toric` ← image6 (s12) `clariti-1-day-toric.webp`
  - `cooper:Biofinity` ← image7 (s14) `biofinity.webp`
  - `cooper:Biofinity Toric` ← image8 (s15) `biofinity-toric.webp`
  - `alcon:Dailies Total One` ← image9 (s17) `dailies-total-one.webp`
  - `alcon:Dailies Total One Toric` ← image10 (s18) `dailies-total-one-toric.webp`
  - `alcon:Total 30 Spherical` ← image11 (s20) `total-30-spherical.webp`
  - `alcon:Total 30 Toric` ← image12 (s21) `total-30-toric.webp`
  - `alcon:Precision 1 Spherical` ← image13 (s23) `precision-1-spherical.webp`
  - `alcon:Precision 1 Toric` ← image14 (s24) `precision-1-toric.webp`
- 추천 카드: 85개 라인 중 12개(구면 6·토릭 6·멀티포컬 0)에 사진. **원본에 사진이 없는 73개 라인**(쿠퍼비전 Biofinity Energys·XR·Proclear·MyDay Multifocal·Proclear Multifocal / 알콘 AIR OPTIX NIGHT & DAY·AIR OPTIX plus HydraGlyde·PRECISION7 Spherical·Toric·AIR OPTIX plus HydraGlyde Multifocal·Dailies Total One Multifocal·Total 30 Multifocal / ACUVUE·Bausch + Lomb·Interojo·Davich Lens 전체)은 사진 영역을 아예 만들지 않음 → 깨진 이미지 0.
- 전체 가격표: 114행 중 20행에 58×46 썸네일. 같은 라인의 30p/90p 행은 그 라인의 패키지 사진 1장을 공유(다른 라인과 공유 0).

### Change
- `contact/index.html`(신규) — 미니앱 기반 + 상단 `← 까비오피스 홈`(`../`)·`렌즈 도구`(`../fx/`) 내비, 카드 `.prod-photo`(16:9 흰 타일·`object-fit:contain`·`loading="lazy"`·`decoding="async"`·`alt`)와 가격표 `.pi-thumb`, `onerror` 시 사진 영역 제거, KO/EN 각주에 사진 안내, `../sw.js` 등록. 판매가만 표시(원가·공급가·API 키·개인 연락처 없음).
- `contact/manifest.webmanifest`(신규) — `start_url`/`scope` `./`, 테마 `#0f62fe`, 아이콘 `../icons/*`.
- `contact/assets/*.webp` 12장(신규).
- `robots.txt` — `Disallow: /kkabi-office/contact/`·`/contact/` 추가(페이지 `<meta name="robots" content="noindex, nofollow">`와 함께).
- `sw.js` **v88** — `ASSETS`에 `./contact/`·`./contact/index.html`·`./contact/manifest.webmanifest`·WebP 12장 추가, `fallbackFor`에 `/contact/` 추가.
- `mini-apps/contact-lens-converter/index.html`·`assets/` 동기화 → `mini-app update 9d18cca5-dec7-48eb-928e-1ba44533e495`.
- `AI/CURRENT_TASK.md`·`AI/CHANGELOG.md`·`AI/MASTER.md`·`AI/TECHNICAL.md` 갱신.

### Acceptance Criteria
- [x] PPTX 슬라이드 1~46의 이미지 전수 확인 · 제품 패키지 12컷 추출·매칭 · 장식 이미지(`image1`·`image2`) 미첨부
- [x] 추천 카드 12개 라인 · 가격표 20행에 제품 라인 1:1 사진, 사진 없는 73개 라인/94행은 깨진 이미지 0
- [x] 공개 저장소 안전: 판매가만, 원가·공급가·API 키·개인 연락처 0
- [x] `<meta name="robots" content="noindex, nofollow">` · 상단 홈/`/fx/` 링크 · `contact/manifest.webmanifest`
- [x] `sw.js` v88(+`/contact/` 프리캐시·폴백) · 오프라인 재열람 정상
- [x] `AI/` 문서 갱신 · `main` 푸시 · GitHub Pages 배포 · 라이브 HTTP 200
- [x] 미니앱 `assets/` 포함 업데이트 완료

### Test Result (2026-12-18, 로컬 http Playwright Chromium · `work/contact-verify/verify.py`)
- **39검사 · 실패 0** — 390×844·1440×900: 콘솔·페이지 오류 0 · 가로 넘침 0px · 외부 요청 0 · `noindex, nofollow`·manifest·홈/`/fx/` 링크 · 구면 6·토릭 6·멀티포컬 0 사진 카드(이미지 `naturalWidth>0`·`loading=lazy`·`alt`) · 가격표 114행 중 20행 사진(12개 라인 일치) · EN 각주/alt · 오프라인 재로드 정상.
- 스크린샷 `work/contact-verify/shots/`: `m-card-photo.png`, `m-pricelist-photo.png`, `m-top.png`, `m-sphere-top.png`, `m-pricelist-top.png`, `d-pricelist-top.png`

### Final Result
- `/contact/` 공개 페이지 배포 완료 · 제품 사진 12컷(12/85 라인, 20/114 행) · `sw.js` v88 · 미니앱 동기화 완료.

## Task (2026-12-17, `/mark/` PR #38) — **카드 판매가 단일 표시 정리** (PR 제출)
담당 **까바(@kkaba1)** · 기준 `main` `6fa8a7a` · 브랜치 `fix/mark-pr38-single-price` · `main` 직접 푸시·merge 없음 (`/fx/` 무수정)

### Goal
PR #37까지 카드 한 장에 `2026 권장소비자가`와 `기존 자료 가격`이 나란히 서 있던 것을 정리합니다. 2026 판매가(`price26`)나 카탈로그 가격(`catalogPrices`)이 있는 카드는 **최신 판매가 1개만**, 둘 다 없는 기존 브랜드 행은 `it.price` 1개만 표시합니다. 가격 데이터는 지우지 않습니다.

### Data / Change
- `mark/index.html` `card()` — 기존 자료 가격 행을 `!p26 && !it.catalogPrices`일 때만 출력하고 라벨은 `specPrice` 하나로 통일(`t((it.catalogPrices || p26) ? 'legacyPrice' : 'specPrice')` 제거).
- i18n 3언어에서 `legacyPrice` 키 제거(KO `기존 자료 가격` · EN `Legacy dataset price` · 中文 `原数据价格`). 화면에 남는 가격 라벨은 `specPrice`(소비자가) · `price26`(2026 권장소비자가) · `catalogPrice`(카탈로그 권장 소비자가)뿐입니다.
- 화면에서 감춘 기존 자료 가격 **125건** = 2026 가격과 겹친 국내 행 121 + 호야 앰플리튜드 카탈로그 이력 4(APP15/APP13/APP45/APP43). 값(`it.price`)은 데이터에 그대로 남습니다.
- 판매가 행이 있는 카드 **4,485건**(2026 권장소비자가 727 + 기존 브랜드 `it.price` 3,758) + 카탈로그 가격 블록 20건. 화면 총 14,645건 · 96개 제조사 · 공식 확인 1,670 / 확인 필요 12,975 는 변동 없음.
- `sw.js` `v86 → v87`.

### Acceptance Criteria
- [x] `p26`·`catalogPrices` 카드는 기존 자료 가격 미노출 · 2026/카탈로그 판매가만 표시
- [x] `p26`·`catalogPrices`가 없는 기존 브랜드 행은 `it.price` 1개(`소비자가`) 표시 유지
- [x] 라벨 3언어 정리 · 공급가·원가·할인가 노출 0건 · 가격 데이터 삭제 0건
- [x] `sw.js` v87 · `AI/CURRENT_TASK.md`·`TECHNICAL.md`·`CHANGELOG.md`·`MARK_COLLECTION.md`·`MASTER.md` 갱신
- [x] 390×844·1440×900 × KO/EN/中文 콘솔·페이지 오류 0 · 가로 넘침 0px · 외부 요청 0 · 카드당 판매가 행 1개 이하
- [x] `fix/mark-pr38-single-price` 푸시 → PR #38 제출 (merge 안 함)

### Test Result (2026-12-17, 로컬 Playwright Chromium · `work/mark-pr38/verify.py`)
- **170검사 · 실패 0** — 정적(`sw.js` v87 · `legacyPrice`·기존 자료 가격 문자열 0 · 데이터 모듈·`/fx/` 무수정 · 주석 밖 공급가/원가/할인가 0) / 6개 뷰포트×언어(콘솔·페이지 오류 0 · 넘침 0px · 외부 요청 0 · 카드당 판매가 행 ≤1 · 14,645 · 1,670/12,975 · 화면에 기존 자료 가격 0) / 14,645 카드 전수 렌더(기존 자료 가격 0 · 판매가 행 4,485 · 카드당 최대 1) / 가격 검색(SULZ 2,100,000 · MY15 2,300,000 · SS3D 250,000+VPB/SFT · LOHAS N40R 600,000만(550,000 숨김) · 프레지오 무브 INF 300,000(250,000 숨김) · E15 550,000 · 컴포트 맥스 580,000 · 클라비스 GL 420,000 소비자가 유지 · APP15 500,000/550,000 카탈로그만) / 도형 패드 9종 · 복사 버튼.
- 스크린샷 `work/mark-pr38/shots/`: `card-{mobile-390,desktop-1440}-{ko,en,zh}-{lohas,app15,sulz,clavis}.png`, `{before,after}-{lohas,app15}.png`, `{mobile-390,desktop-1440}-{ko,en,zh}-top.png`

### Final Result
- PR #38 제출본(까바 구현, merge는 까비·주민균 몫). `sw.js` **v87**, 화면 **14,645건 · 96개 제조사 · 공식 확인 1,670건 · 공식 PDF 9종**, 카드 판매가는 최신 1개만.

---

## Task (2026-12-17, `/mark/` PR #37) — **에실로·바리락스·니콘 2026 각인 추가 + 호야/에실로·니콘 2026 소비자가 반영** (PR 제출)
담당 **까바(@kkaba1)** · 기준 `main` `6061b89` · 브랜치 `feat/mark-pr37-essilor-nikon-2026` · `main` 직접 푸시·merge 없음 (`/fx/` 무수정)

### Goal
에실로코리아 『2026년 10월 권장소비자가격표』(71쪽 전체본, G2~G6 p62~65)와 호야 『2026 소비자 가격표』(Ver.20260401, 39쪽)를 근거로 `/mark/`의 빠진 에실로·바리락스·니콘 국내 각인을 추가하고, 기존 행은 공식 확인으로 승격하며, 2026 **권장소비자가**를 기존 카드 UI에 표시한다. 호야 레이아웃 패널(PR #36)과 같은 패턴으로 에실로·바리락스·니콘 2026 레이아웃·각인 안내 패널(KO/EN/中文)을 더한다. 공급가·할인가·원가는 넣지 않는다.

### Data
- **신규 국내 각인 154건** (`mark/essilor-nikon-2026-kr.js`) — 에실로 72 · 니콘 82
  - 바리락스 XR(Pro/Track/Fit/Design) · 피지오 익스텐시(일반/KAN/Fit/Track) · 아이젠(부스트·스타트 RX/여벌·K) · 이머시아(Fit/일반 × Mid/Room) — G2·G3(p62~63). 컴포트 맥스(Fit/KAN/일반)는 국내 원문에 이미 카드가 있어 새 카드를 만들지 않고 승격만 했습니다.
  - 니콘 Z 시리즈(씨맥스 얼티밋·마스터, 프레지오 파워·와이드·어드밴스 Z — 4굴절률×3누진대 10/12/14) · LOHAS 홈(국내 원문에 없던 20/22mm) · 홈 & 오피스 프로(1M/2M/3M) · 솔테스 와이드 프로 — G4(p64).
- **기존 행 공식 확인 승격 97건** (키 68개) — 에실로 46(바리락스 컴포트 맥스 6 · Fit 12 · 칸 6 · 리버티 3.0 6 · Fit 12 · 클래식 4) · 니콘 51(LOHAS 액티브 9 · 워크 6 · 리딩 6 · 프레지오 무브 INF 9 · 퍼스트 9 · 엔트리 9 · 솔테스 와이드 네오 3). 2026 PDF가 인쇄한 각인과 같은 계열이면 승격(니콘 퍼스트·엔트리는 PDF가 `Π`, 국내 원문이 `N` 표기라 원문은 유지하고 `Π10` 검색 별칭만 추가).
- **2026 소비자가(권장소비자가만)** — 카드 `price26` 필드로 **727건**(에실로 118 · 니콘 133 · 호야 476 = 국내 69 + 해외 Grez 호야 407)에 표시. 기존 국내 행은 `2026 권장소비자가` + `기존 자료 가격`을 함께, 신규·해외 행은 2026 가격만. 근거 PDF·쪽·코팅 기준을 카드 아래 `.p26` 줄에 적습니다.
  - 에실로·바리락스·니콘 38개 가격 묶음 — XR(180~260만) · 피지오 익스텐시(55~115만) · 컴포트 맥스(38~73만) · 리버티 3.0(19~52만) · 이머시아(28~73만) · 아이젠(19~65만) · 니콘 Z(55~210만) · LOHAS(40~60만) · 프레지오(18~50만) · 홈&오피스 프로(30~60만) · 솔테스(17~50만)
  - 호야 35개 가격 묶음(`mark/hoya-2026-price.js`) — 마이셀프(170~270만) · 라이프스타일4(75~115만) · 발란시스 KR(58~93만) · 다이나믹 KR(38~68만) · 앰플리튜드(19~50만) · 스텔리파이 콤피(VP/VPB/SFT) · 스텔리파이 단초점·여벌(마크별) · 비쥬프로(35~80만) · 워크스타일/워크스마트 · 싱크3 · 뉴럭스 · 언루트(60~80만). 클리어·메이리오 기준, 공급가 없음.
- **레이아웃·각인 안내 패널** `#enLayoutPanel` — G2 바리락스 11제품 · G3 아이젠/리버티/이머시아 9제품 · G4 니콘 14제품 사양표(굴절률·기본 코팅·음각마크 코쪽/귀쪽 또는 귀쪽/코쪽·도수범위·가입도·누진대) + G6 솔테스 처방 가이드(타입 1~4, 가상 원용아이포인트, NS 15mm/4mm/5mm/N4, 십자포인트 금지).
- **PR #36 정정** — 호야 2026 PDF p21이 인쇄한 1.55/1.50 비쥬프로 마크는 `E1L`/`E1i1L`/`E21L`/`E2i1L`인데 PR #36이 `E11`/`E1i1`/`E21`/`E2i1`로 적어 4행과 공식 키 4개를 정정했습니다.
- **화면 수치**: 14,491 → **14,645건**(국내 3,944 → **4,098** + 해외 10,547) · 제조사 96 그대로 · 공식 확인 1,419 → **1,670**(+251 = 신규 154 + 기존 승격 97) · 확인 필요 13,072 → **12,975** · 공식 PDF 8종 → **9종** · 공식 확인 키 1,147 → **1,349**(+202, 기존 4키 표기 정정 포함 전체 새 키 206) · `sw.js` **v86** (새 모듈 2개 프리캐시 추가).

### Acceptance Criteria
- [x] 기존 국내(`OPTICIAN_MARKINGS_KR`)·해외(`OPTICIAN_MARKINGS`) 리터럴 바이트 동일·건수 불변 / 기존 공식 키 1,147개 값 보존(PR #36 4키 정정 제외)
- [x] 에실로·바리락스·니콘 2026 PDF 각인 누락분만 신규 카드(154) · 기존 행 중복 카드 0 · 승격 97
- [x] 2026 권장소비자가만 표시(공급가·원가·할인가 문자열 0) · 에실로/니콘/호야 727건 · 기존 자료 가격 보존
- [x] 레이아웃·각인 안내 패널 KO/EN/中文 · 카드 `.p26` 근거·쪽·코팅 기준
- [x] `sw.js` v86 · `AI/CURRENT_TASK.md`·`TECHNICAL.md`·`CHANGELOG.md`·`MARK_COLLECTION.md`·`MASTER.md` 갱신
- [x] 390×844·1440×900 × KO/EN/中文 콘솔·페이지 오류 0 · 가로 넘침 0px · 외부 요청 0 · 검색·필터·가격·패널·도형 패드 회귀 0
- [x] `feat/mark-pr37-essilor-nikon-2026` 푸시 → PR #37 제출 (merge 안 함)

### Test Result (2026-12-17, 로컬 Playwright Chromium · `work/mark-pr37/verify.py`)
- **1,260검사 · 실패 0** — 데이터 불변식(국내/해외 리터럴 바이트 동일 · 기존 공식 키 1,147 보존 · 새 키 202 · 모듈 행 154 · 가격 묶음 38+35 · 공급가/원가 0) / 6개 뷰포트×언어(콘솔 0 · 페이지 오류 0 · 넘침 0px · 외부 요청 0 · 수치 14,645 · 1,670/12,975) / 패널 열림 상태 넘침 0 · 3언어 헤더 · `SULZ` 카드 가격 2,100,000원 · 공식 배지 / 신규 각인 검색(SULZ·N54·74 / 4D·H1/N5·e74한·Π10·SW N4·E1L) / 공식 확인 필터 1,670 / 가격(LOHAS N40R 600,000+기존 550,000 · 컴포트 맥스 580,000 · 리버티 3.0 420,000 · MY15 2,300,000 · SS3D 250,000+VPB/SFT · SA3 180,000 · E15 550,000 · 이머시아 Fit Room 730,000 · 아이젠 부스트 650,000 · 홈&오피스 프로 600,000) / 도형 패드 9종 · 복사 버튼.
- 스크린샷 `work/mark-pr37/shots/`: `mobile-390-{ko,en,zh}-{panel,card}.png`, `desktop-1440-{ko,en,zh}-{panel,card}.png`, `en-panel-{m,d}.png`

### Final Result
- PR #37 제출본(까바 구현, merge는 까비·주민균 몫). `sw.js` **v86**, 화면 **14,645건 · 96개 제조사 · 공식 확인 1,670건 · 공식 PDF 9종**.

---

## Task (2026-12-17, `/mark/` PR #36) — **HOYA 2026 소비자 가격표(Ver.20260401) 각인·레이아웃 반영** (PR 제출)
담당 **까바(@kkaba1)** · 기준 `main` `0d54607`(까비 `/fx/` v83 배포 후 rebase) · 브랜치 `feat/mark-pr36-hoya-2026-pdf` · `main` 직접 푸시 없음

### Goal
주민균 님이 보낸 호야 『2026 소비자 가격표』 PDF(39쪽, Ver. 20260401)를 근거로 `/mark/` 의 누락 호야 각인과 레이아웃·최소 가공 조건을 보강하고 `sw.js` `v84` 로 올려 PR #36을 제출한다. 기존 국내 3,883건·해외 10,547건·공식 확인 887키는 훼손하지 않는다.

### Data
- **신규 국내 각인 45건** (`mark/hoya-2026-kr.js`) — 다이나믹 `DPI/DPK/DK` 18 · 스텔리파이 콤피·단초점·여벌 11 · 비쥬프로 올데이·플렉스(인디비주얼 포함) 16
- **공식 확인 승격 504건** — 해외 행 427(마이셀프·라이프스타일4·워크스타일3·워크스마트·슈퍼리더·싱크3 프로·누릭스 V+·언루트·앰플리튜드) + 국내 원문 32(발란시스 KR·라이프스타일 발란시스·언루트·앰플리튜드) + 신규 45. 키 887 → 1,147(+260)
- **레이아웃 차트 33~39쪽** — 누진대별 EP 기준 상·하부림 최소(16mm 12/20 · 15mm 12/19 · 14mm 12/18 · 13mm 12/17 · 12mm 11/15 · 11mm 11/14), 워크스타일3 18~24mm(F/N/최소 EP/B), 제품별 EP 조건(12/18 · 18/10 · 10/16), 가입도 코드(0.75D 07 ~ 3.50D 35 · F/B/W · 200), 디자인 타입(M/A/S/D/E · I/U/O), 각인 위치(제품마크 이측 · 가입도 비측)
- 화면 14,446 → **14,491건**(국내 3,944 + 해외 10,547) · 공식 확인 915 → **1,419** · 확인 필요 13,072 · 공식 PDF 8종
- `sw.js` `v83 → v84`(`0d54607`이 v83을 사용 중이라 충돌 방지를 위해 v84)

### Acceptance Criteria
- [x] 기존 국내 3,883건 리터럴·해외 10,547행·기존 공식 확인 887키 무변경(새 키는 뒤에만 추가)
- [x] HOYA 2026 가격표에만 있는 각인 45건 추가 — `DPI/DPK/DK` 구분, 발란시스 KR·라이프스타일 발란시스·언루트·앰플리튜드는 기존 국내 행에 근거만 부여
- [x] 레이아웃·최소 가공 조건을 `/mark/` 상세(카드 `.h26` 블록)와 `📐` 패널에 KO/EN/中文으로 표시
- [x] `sw.js` `v84` · `AI/CURRENT_TASK.md`·`TECHNICAL.md`·`CHANGELOG.md`·`MARK_COLLECTION.md` 갱신(구수치 697/13,749 제거)
- [x] 390×844·1440×900 × KO/EN/中文 콘솔 오류 0 · 가로 넘침 0px · 기존 검색·도형 패드·필터 회귀 0
- [x] `feat/mark-pr36-hoya-2026-pdf` 푸시 → PR #36 생성

### Test Result (2026-12-17, 로컬 Playwright Chromium · `work/hoya2026/verify.py`)
- **187검사 · 실패 0** — 데이터 불변식(키 1,147 · 항목 1,419 · 신규 45 · 근거 8종) / 6개 뷰포트×언어(콘솔 0 · 넘침 0px · 카드 24 · 자리표시자 0 · 외부 요청 0) / 신규 45각인 검색·배지·근거 / 레이아웃 블록·패널 / 국내 표기 별칭(싱크3 프로·마이셀프 등) / 회귀(검색·도형 패드·제조사 칩 97·Clic 카드)
- 스크린샷 `work/hoya2026/shots/` — `v84-{mobile-390,desktop-1440}-{ko,en,zh}-panel.png`, `card-{ko,en}-{visupro,sync,ls}.png`

---

## Task (2026-12-17, `/fx/` 어린이 근시억제) — **마이오스마트(D.I.M.S.) · 스텔리스트(H.A.L.T.) 실데이터 반영·배포** (완료)
담당 **까비(구현·검증·배포)** · 기준 `main` `9fcc342` · `main` 직접 푸시(까바 `@kkaba1` `/mark/` PR #36과 무관 — `mark/` 무수정)

### Goal
`/fx/` 체험 탭 어린이 근시억제 카드(`#myopiaCard` — 기존에 `#tryMyopiaCard`로 불리던 카드)에 한국호야렌즈 공식 『마이오스마트 가격표 시안 R3』 PDF와 에실로코리아 『2026년 10월 소비자가격표』 PDF의 어린이 근시억제 렌즈 공식 데이터를 **두 대표 제품 나란히 비교**로 반영하고 배포·검증한다.

### Data
- **HOYA 마이오스마트 (D.I.M.S. · Defocus Incorporated Multiple Segments)**
  - 제품 4종(소비자 권장가): 마이오스마트(MS코팅) **52만 원** · 마이오스마트 풀컨트롤(풀컨트롤 코팅 — 내구성 강화·블루라이트 차단·전면 항균·99.9% UVA/UVB 차단) **57만 원** · 마이오스마트 카멜레온(Gray 변색 + 풀컨트롤 코팅) **57만 원** · 마이오스마트 선버드(Gray 편광 + MS코팅) **57만 원**
  - D.I.M.S. 광학 구조: 중심 클리어 존 직경 약 **9.4 mm**, 주변부 D.I.M.S. 존 직경 약 **33 mm**·디포커스 **+3.50 D**
  - 주문 도수: 클리어(일반/풀컨트롤) 구면 0.00~−13.00D · 난시 0.00~−4.00D · 합도수 −13.00D · 프리즘(단안) 3△ (직경 75mm Plano~−8.00D / 70mm −8.25~−10.00D / 65mm −10.25~−11.50D / 60mm −11.75~−13.00D), 선케어(카멜레온·선버드) 구면 0.00~−10.00D · 난시 0.00~−4.00D · 합도수 −10.00D · 프리즘 3△ (75mm Plano~−6.00D / 70mm −6.25~−7.50D / 65mm −7.75~−8.50D / 60mm −8.75~−10.00D)
  - 허가·임상: 식약처 수입허가 **수허 21-265호** · 특허 `US 2017/0131567 A1` · **8년 임상**(IMC 2024) · 국내 어린이 착용자 **97%** 근시 관리 효과성(HOLK sales data, 3단계 이상 시력변화 3%) · **1천만 장** 이상 판매(2024 ISRA data)
- **에실로 스텔리스트 (H.A.L.T. · Highly Aspherical Lenslet Target)**
  - Rx **52만 원** · 폴리카보네이트(PC) · Crizal Rock 코팅(Blue-violet 400~455nm 보호)
  - 구조: 중심 단초점 선명 영역 직경 약 **9 mm**, 주변부 근시 억제 존 직경 약 **57.1 mm**에 고도화 비구면 마이크로렌즈 **1,021개**가 **11개 링**으로 분포
  - 도수: 구면 0.00~−12.00D · 난시 0.00~−4.00D · 합도수 −12.00D까지
  - 인증·임상: **미국 FDA 승인** · 식약처 임상자료 심사 완료(`조협-2026-19-053`) · 근시 진행 **2년 평균 71% 억제**(미국 9개 클리닉 6~12세 2년 임상)
- 기존 시뮬레이션(일반 단초점 vs 근시억제 설계 단면·착용 시야·6년 진행 예시)은 그대로 유지 — 주변부 부가 기본값을 D.I.M.S. 실측 **+3.50 D**로 맞추고 미세렌즈 링을 9.4/33 mm 비율(클리어 존 약 28%)로 조정
- 3개 언어 KO/EN/中文 신규 i18n 키 54개씩 · `sw.js` `v82 → v83`

### Acceptance Criteria
- [x] `#myopiaCard`에 마이오스마트(D.I.M.S.) 4종 가격·9.4mm/33mm/+3.50D·도수 범위·허가·임상 근거 반영
- [x] `#myopiaCard`에 스텔리스트(H.A.L.T.) 가격·소재·코팅·9mm/57.1mm/1,021개·11링·도수·FDA/71%/조협-2026-19-053 반영
- [x] 두 제품을 같은 구조의 카드로 나란히 비교(≥860px 2열 · 모바일 세로 배치)하고 KO/EN/中文 모두 누락 없음
- [x] 기존 시뮬레이션 토글·링·나이·시야 패널 동작 회귀 0 · 콘솔 오류 0 · 가로 넘침 0px (390×844 · 1440×900)
- [x] `sw.js` `v83` · `AI/` 문서 갱신 · `main` 푸시 → GitHub Pages `success` · 라이브 스크린샷 확보
- [x] `mark/` 디렉터리 무수정(까바 PR #36 충돌 방지)

### Test Result (2026-12-17, 로컬 Playwright Chromium · `work/fx-myopia-verify.py`)
- **298검사 · 실패 0** — 390×844·1440×900 × KO/EN/中文: 카드 열기·접기, 단초점↔근시억제 토글, 링 ON/OFF, 나이 슬라이더, 시야 패널 클릭, 언어 버튼 KO↔EN↔中文 전환, 콘솔·페이지 오류 0, 문서·카드 가로 넘침 0px, i18n 키 미번역 0, 두 제품 문구 존재·타언어 잔존 0
- 스크린샷 `work/fx-myopia-shots/local-myopia-{390,1440}.png`, `local-brands-{390,1440}.png`, `local-try-{390,1440}.png`

### Final Result
- `main` 푸시·GitHub Pages 배포 성공 확인 · 라이브 `https://narcionv-dev.github.io/kkabi-office/fx/` 390×844에서 `#myopiaCard` 펼친 스크린샷 `work/fx-myopia-shots/live-myopia-390.png`
- 참고: 계획서에는 카드 id가 `#tryMyopiaCard`로 적혀 있었으나 실제 마크업 id는 `#myopiaCard`(data-fold=`myopia`)입니다 — id 변경 없이 실제 마크업 기준으로 작업했습니다.

---

## Task (2026-12-17, PR #35) — `/mark/` **HOYA 69건 · Shamir/KODAK 149건 공식 확인 승격** (PR 제출)
담당 **까바(`@kkaba1`)** 구현 → 까비·주민균 검수·배포(PR 만, `main` 직접 푸시 금지). 기준 `main` `674c751` · 브랜치 `feat/mark-pr35-hoya-shamir-kodak`

### Goal
주민균(`@joomingyun7`) 님 피클로 받은 `[Muse]` 누진 마킹 v3 핵심 문서 5종을 현재 `/mark/` 데이터와 교차 확인해, 검증을 통과한 공식 확인 승격분을 반영한다(까바 2026-12-17 "확인하고 데이터 교차 확인해서 적용해봐").

### Data
- HOYA: `0-hoya-apply-patch.md` 57키(69건) 전수 일치 — Clic-Optic 47키/47건 · Grez Optic 10키/22건(Sync III 6키×3건) · 불일치 10건 미포함 · 마크 미기재 3건 기존 EPIC 유지
- Shamir/KODAK: 후보 151건(SHAMIR 140 · Signet Armorlite 3 · VERRES KODAK 8) 전원 현재 데이터와 일치 → **보수 제외 2건**(Clic-Optic Driver Intelligence Sun/Moon PAL, 비측 `DI*PC`, MFH 11 vs 공식 18) → **149건 반영**(Shamir 138건/122키 · KODAK 11건/11키) · 불일치 38건 제외 유지 · Autograph InTouch 접두 허용 54건 포함
- 키는 실제 `vkey`와 같은 `출처|제조사|제품명|ns[0]` 형식(HOYA·Shamir 검증 문서가 적은 `ns` 전체 이어붙이기 아님 — 다중 `ns` 15행 누락 방지)
- `OPTICIAN_MARKINGS_OFFICIAL` 697 → **887키** · `공식 확인` 697 → **915건** · `카탈로그 확인 필요` 13,749 → **13,531건** · 근거 4 → **7종**(HOYA 69 · Shamir 138 · KODAK 11 추가) · 화면 14,446건·96개 제조사 불변
- 한미스위스광학 C3 차트 6종·제품명 16개(2017년 이미지 PDF 육안 판독)와 JIC VISION 다비치PB 20건(제목만)은 현재 데이터에 없음 → 교차 결과만 정리, 데이터 미반영
- `sw.js` `v81 → v82`

### Acceptance Criteria
- [x] HOYA 57키 = 실데이터 69건, 기존 697키와 겹침 0, 불일치 10건 미승격
- [x] Shamir/KODAK 149건 승격 · 보수 제외 2건 `카탈로그 확인 필요` 유지 · 불일치 38건 미승격
- [x] 정적 HTML·머리말 숫자 14,446 · 96 · 3,899+10,547 · 915/13,531 · 공식 PDF 7종 · KO/EN/中文 근거 문구
- [x] 390×844 · 1440×900 × KO/EN/中文 오류 0 · 가로 넘침 0px · 외부 요청 0 · 도형 패드 9종 · 필터·제조사 짝·복사·카메라·호야 카탈로그 회귀 0
- [x] `sw.js` `v82` · `AI/` 문서 갱신 · PR #35 제출

### Test Result (2026-12-17, 로컬 Playwright Chromium · `work/kkabi-mark-v6/verify.py`)
- **204검사 · 실패 0** — 상세 수치는 `AI/CHANGELOG.md` 2026-12-17 PR #35 항목
- 스크린샷 `work/kkabi-mark-v6-shots/mark-v82-{mobile-390,desktop-1440}-{ko,en,zh}.png`, `mark-v82-mobile-390-ko-{top,pad,brandchips,clic-card,filter}.png`

### Final Result
- PR #35 제출본입니다(까바 구현, 병합은 상대 몫). `sw.js` `v81 → v82`, 공식 확인 697 → **915건** · 근거 4 → **7종** · 키 697 → **887개**
- 다음 단계: 보수 제외 2건(Clic-Optic Driver Intelligence Sun/Moon PAL MFH 불일치)과 KODAK Unique Infinite MFH 14 vs 13 확인 · 한미스위스광학·JIC VISION 원문 확보 시 반영

---

## Task (2026-12-16, PR #34) — `/mark/` **Clic-Optic 5,420건 반영 · 화면 14,446건** (PR 제출)
담당 **까바(`@kkaba1`)** 구현 → 까비·주민균 검수·배포(PR 만, `main` 직접 푸시 금지). 기준 `main` `6ee5ea0` · 브랜치 `feat/mark-clic-optic-5420`

### Goal
Clic-Optic 공개 카탈로그 추가 수집분을 `/mark/` 누진 마크 검색기에 반영해 **Clic-Optic 2,100 → 5,420건**, 화면 **11,130 → 14,446건**으로 넓히고, PR #32·#33의 제조사 정규화·분류·중복 제거·공식 확인 규칙을 그대로 지킨다.

### Data
- 입력 `work/clic-optic/markings.json` (총 5,420건 · 30개 브랜드 · 커버리지 78.5% · 2026-12-16 13:55 수집)
- 기존 v78 Clic-Optic 2,100건은 새 5,420건에 **전부 값 변경 없이 포함** → **신규 +3,320건**
- **제조사 표기 정규화(PR #32 `brand_norm`)**: `Carl Zeiss → CARL ZEISS`(341) · `MEGA OPTIC → Mega Optic`(154) · `OPTISWISS → Optiswiss`(275) · `OPHTALMIC → Ophtalmic`(155)
- **중복 접기(v78 규칙)**: `RODENSTOCK MyCon 2` 4건(Grez ↔ Clic) Grez 행 접고 Clic 행에 `src:["Grez Optic"]` · 기존 MyCon 4건 src 유지 → Clic 교차 출처 8행, 누적 접힘 8건(Grez 4,344 → 4,340)
- `markings.js` 행 수 = **14,430건(국내 3,883 + 해외 10,547)** — 호야 카탈로그 16건은 화면에서만 합쳐 **14,446건(국내 3,899)**
- 제조사 칩 **81 → 96개**(+`제조사 미상` 7건) — Clic 신규 15곳(MONT-ROYAL · CODIR · INDO OPTICAL France · HEPHILENS - PRATS FRANCE · OPTIC 2000 · VOLCANE · VERRES KODAK · LEICA EYECARE · ADN OPTIS · DIVEL FRANCE · LESA FRANCE · GREICHE & SCAFF · KRYS · OPTICAL CENTER · optovision)
- `공식 확인` **697 그대로** (Clic-Optic 2차 DB 승격 0) / `카탈로그 확인 필요` **13,749**

### Acceptance Criteria
- [x] 국내 3,883건 리터럴·공식 확인 697키 리터럴 v80과 바이트 동일 · Grez/EPIC/OptoGrid/ABDO/Varilux 행 값·순서 유지(접힌 MyCon 2 4행 제외)
- [x] Clic-Optic 5,420건 반영 · 신규 15개 제조사 칩·검색·카드 정상 · Clic-Optic 승격 0
- [x] 정적 HTML·`markings.js` 머리말 숫자 14,446건 · 96개 제조사 · 3,899+10,547 · 697/13,749 일치
- [x] 390×844 · 1440×900 × KO/EN/中文 콘솔·페이지 오류 0 · 가로 넘침 0px · 외부 요청 0 · 도형 패드 9종 일치 · 필터·제조사 짝 9쌍·복사·카메라 폴백 정상
- [x] `sw.js` `v80 → v81` · `AI/` 문서 갱신 · PR #34 제출

### Test Result (2026-12-16, 로컬 Playwright Chromium · `work/kkabi-mark-v5/verify.py`)
- **151검사 · 실패 0** — 상세 수치는 `AI/CHANGELOG.md` 2026-12-16 PR #34 항목
- 스크린샷 `work/kkabi-mark-v5-shots/mark-v81-{mobile-390,desktop-1440}-{ko,en,zh}.png`, `mark-v81-mobile-390-ko-{top,pad,brandchips,clic-card,filter}.png`

### Final Result
- PR #34 제출본입니다(까바 구현, 병합은 상대 몫). `sw.js` `v80 → v81`, 화면 11,130 → **14,446건** · 제조사 칩 81 → **96개**
- 다음 단계: Clic-Optic 카탈로그 잔여분 추가 수집(6,908건 중 5,420건 수집) · ABDO 2020 이미지 페이지 OCR · 호야 카탈로그 위치·가격 단위 확인

---

## Task (2026-12-16, PR #33) — `/mark/` **호야 앰플리튜드 카탈로그 이식 + PR #32 후속 3건** (PR 제출)
담당 **까바(`@kkaba1`)** 구현 → 까비·주민균 검수·배포(PR 만, `main` 직접 푸시 금지). 기준 `main` `a814105` · 브랜치 `feat/mark-hoya-amplitude-and-followup`

### Goal
1) 매장에서 만나는 **호야 앰플리튜드 맥스·클래식**(APX·APC) 제품마크와 카탈로그 권장 소비자가를 `/mark/` 에서 볼 수 있게 하고, 2) PR #32 검수에서 나온 **EPIC 2020 10행 제조사·제품명 쪼개짐 · 정적 부제 낡은 숫자 · CHANGELOG 수치 오기**를 바로잡는다.

### Data
- 호야 카탈로그 2026-04-01판 v40 p.12 → `mark/hoya-amplitude-20260401.js` (**신규 카드 16** = 앰플리튜드 맥스 8 APX·클래식 8 APC, **가격 이력 4** = APP15·APP13·APP45·APP43)
- `markings.js` 행 수는 **11,114건(국내 3,883 + 해외 7,231) 그대로** — 카탈로그 16건은 화면에서만 합쳐 **11,130건(국내 3,899)**
- EPIC 2020 색인 493행 중 **10행**(`Landon Lens` 6 · `Nassau Lens` 1 · `Shore Lens` 3) 제조사·제품명 복원 · 제조사 칩 84 → **81개**
- `공식 확인` **697** / `카탈로그 확인 필요` **10,433** (카탈로그 신규 카드는 공식 확인 미부여)

### Acceptance Criteria
- [x] 호야 카탈로그 16건 코드마다 1건 검색 · `제품마크 … · 위치 미확인` · 카탈로그 가격 + 원문 링크 · `공식 확인` 배지 없음
- [x] 기존 플러스 4건에 기존 가격 유지 + 카탈로그 가격 이력 · 같은 코드가 이미 있는 행은 건너뛰기(`return` → `continue`)
- [x] EPIC 2020 10행 복원 · 제품명 앞 `Lens` 접두사 0건 · 제조사 칩 81개
- [x] 정적 부제 11,130건 · 81개 제조사 · 데이터 주석 3,899+7,231 = 11,130 · 697/10,433
- [x] 카드 출처 배지 `title` 자리표시자 0건 · CHANGELOG `NIKON` 110 → 102건
- [x] 390×844 · 1440×900 × KO/EN/中文 오류 0 · 넘침 0px · 외부 요청 0 · `sw.js` v80

### Test Result (2026-12-16, 로컬 Playwright Chromium · `work/kkabi-mark-v4/verify.py`)
- **127검사 · 실패 0** — 상세 수치는 `AI/CHANGELOG.md` 2026-12-16 PR #33 항목
- 스크린샷 `work/kkabi-mark-v4-shots/mark-v80-{mobile-390,desktop-1440}.png`

### Final Result
- PR 제출본입니다(까바 구현, 병합은 상대 몫). `sw.js` `v79 → v80`, 프리캐시에 `mark/hoya-amplitude-20260401.js` 추가
- 다음 단계: Clic-Optic 추가 수집분 5,137건 편입 · 호야 카탈로그의 각인 위치·가격 단위 확인되면 채우기 · ABDO 2020 이미지 페이지 OCR

---

## Task (2026-12-16, PR #32) — `/mark/` **제조사 정규화·복원 + ABDO 2020 공식 PDF 편입 + 후속 보완** (PR 제출)
담당 **까바(`@kkaba1`)** 구현 → 까비·주민균 검수·배포(PR 만, `main` 직접 푸시 금지). 기준 `main` `6e47cea` · 브랜치 `feat/mark-normalize-official-pdfs`

### Goal
1) 제조사가 비어 있거나(99건) 이름이 잘린(38행) 카드를 **원문에서 다시 읽어** 고치고, 같은 회사가 두 칩으로 갈라진 것을 정리하며, 2) **ABDO 2020 공개 PDF**를 새 승격 근거로 편입하고(Rodenstock 2026·TVC 기준·디오 각인표 대조), 3) 검색어를 넣었을 때 **도형 패드 숫자가 결과 건수와 엇갈리던 문제**를 고친다.

### Data
- 국내 3,883건: **원문 무변경**(v78 리터럴 바이트 동일) · Clic-Optic은 v78의 **2,100건 기준**(추가 수집 5,137건 제외)
- 해외 7,231건 = Clic-Optic 2,100 · Grez 4,344 · EPIC 465 · **ABDO 2020 156** · OptoGrid 90 · ABDO 2018 56 · Varilux 20 (Clic-Optic과 완전히 같은 4건 접음)
- 승격 **697** = Varilux 20 · EPIC 465 · **ABDO 2020 156** · ABDO 2018 56 / 직접 확인 필요 10,417
- 제조사 표기 해외 96 → 74종 · 국내·해외 짝 9쌍 · 제조사 미상 7건

### Acceptance Criteria
- [x] 제조사 미분류 99 → 7건(남은 7건은 EPIC 색인 자체가 빈 행 — `제조사 미상` 칩으로 노출)
- [x] 잘린 제조사 9종 38행 복원 · 동일 제조사 중복 표기 18묶음 정규화 · 국내·해외 짝 9쌍 양방향 검색
- [x] ABDO 2020 Zeiss 156행 편입·승격 / Rodenstock 2026 구조 검증(승격 0) / TVC v2.0·v2.3 기준 정리 / 디오 124행 대조(106행 확인)
- [x] 도형 패드 건수 = 현재 검색어 결과와의 교집합(검색어 4조건 × 9종 전부 일치)
- [x] `AI/MARK_COLLECTION.md` `어걋나지` → `어긋나지` 및 새 근거·한계 기록, 화면 수치 하드코딩 제거
- [x] 390×844 · 1440×900 × KO/EN/中文 오류 0 · 넘침 0px · 외부 요청 0 · `sw.js` v79

### Test Result (2026-12-16, 로컬 Playwright Chromium · `work/kkabi-mark-v3/verify.py`)
- **66검사 · 실패 0** — 상세 수치는 `AI/CHANGELOG.md` 2026-12-16 항목
- 스크린샷 `work/kkabi-mark-v3-shots/`(`mark-v79-mobile-390.png`, `mark-v79-mobile-pad.png`, `mark-v79-desktop-1440.png`)

### Final Result
- PR 제출본입니다(까바 구현, 병합은 상대 몫). `sw.js` `v78 → v79`. 총 11,120 → **11,114건**(ABDO 2020 156행 편입 · 같은 제품 162행 `src` 합침), 공식 확인 611 → **697건**
- 다음 단계: Clic-Optic 추가 수집분 5,137건 편입 · ABDO 2020 이미지 페이지(7개 제조사) OCR · Rodenstock 제품별 주문코드 표 확보 시 승격

---

## Task (2026-12-15, 2차) — `/mark/` **해외 5종·Clic-Optic 통합 + PR #29 후속 개선 3건** (PR 제출)
담당 **까바(`@kkaba1`)** 구현 → 까비·주민균 검수·배포(PR 만, `main` 직접 푸시 금지). 기준 `main` `24115cc`

### Goal
1) 해외 자료를 **11,120건**으로 늘려 매장에서 만나는 해외 렌즈 각인을 찾을 수 있게 하고, 2) 공식 PDF 3종으로 **611건**을 `공식 확인` 으로 승격하며, 3) PR #29 검수에서 나온 **도형 패드 건수 불일치 · `/`·`-` 검색이 각인 카드를 상위에 못 올림 · 1.53 굴절률 구간** 문제를 고친다.

### Data
- 국내 3,883건: **원문 무변경**(v77 리터럴 바이트 동일)
- 해외 7,237건 = Clic-Optic 2차 DB 2,100 + 해외 5종 5,141 − 명백한 동일 항목 4(Grez MyCon)
- 승격 611 = Varilux 2026 PDF 20 · EPIC 2020 PDF 471 · ABDO 2018 PDF 120 / 미승격 10,509(Grez·OptoGrid·Clic-Optic)
- Varilux 심볼 PNG 25컷 `mark/varilux-symbols/` (204KB)

### Acceptance Criteria
- [x] `markings.js` 통합 후 총 11,120건 · 국내 리터럴 무변경 · `-`/빈 값 추측 채움 0
- [x] 도형 패드 9종 버튼 건수 = 결과 건수 / `/`·`-` 상위 24건 모두 각인 포함 / 1.53 칩 별도
- [x] Varilux 카드에 심볼 그림(`naturalWidth>0`), 외부 요청 0건
- [x] 390×844 · 1440×900 × KO/EN/中文 오류 0 · 넘침 0px · 시크릿 0
- [x] `sw.js` v78 + 심볼 25컷 프리캐시 · 오프라인 동작 · `/fx/` 회귀 0(v75 숨김 카드 6개·5탭)

### Test Result (2026-12-15, 로컬 Playwright Chromium · `work/kkabi-mark-v2/verify.py`)
- **109검사 · 실패 0** — 상세 수치는 `AI/CHANGELOG.md` 2026-12-15 2차 항목
- 스크린샷 `work/kkabi-mark-v2-shots/` (`v78-mark-{390,1440}-{ko,en,zh}-{top,cards}.png`, `…-ko-{slash,dash,idx153,official,varilux,grez-card,offline}.png`, `v78-fx-*`)

### Final Result
- 브랜치 `feat/mark-overseas-5sources` → **PR 제출**(`sw.js` v78). 병합·배포는 까비 담당

---
노션 안건 3 `누진마크검색기제작` 확정 사양 · 담당 **까바(`@kkaba1`)** 구현 → 까비 검수·배포(PR 만, `main` 직접 푸시 금지)

### Goal
매장에서 손님이 쓴 렌즈의 비측 각인을 **카메라로 비추거나 도형·문자로 입력해 4,783건에서 바로 찾고**, 카드의 각인 도식·누진대·MFH로 실제 렌즈와 대조한다.

### Requirements
- **분할 화면 고대비 카메라 확대경**(상단 접기/펼치기): 후면 카메라 `getUserMedia`, 고대비(흑백+contrast), 색반전, 줌(네이티브 `zoom` 없으면 CSS scale), 토치(미지원 시 비활성), **100% 로컬 처리**(서버 전송·저장 0), 접기·페이지 이탈·백그라운드에서 `track.stop()`
- **폴백 필수**: 권한 거부·HTTPS 아님·카메라 없는 PC에서도 오류로 막히지 않고 안내 + 하단 검색 100% 동작
- **도형 원탭 패드**(○ △ □ ◇ ☆ * + / -) + 다중어 AND 검색·기호 정규화·**국내 유통 우선 정렬**·제조사(30)·굴절률·MFH 칩 필터·빈 결과 초기화·입력창 16px
- **결과 카드**: 비측/피팅 크로스/이측 **SVG 각인 도식**, 누진대·MFH·굴절률·재질·유형·**검증 배지**(`공식 확인` ↔ `카탈로그 확인 필요`), 데이터 없는 값은 `미기재`
- **KO/EN/中文** 토글, `/fx/` ↔ `/mark/` 상호 링크(`fx/` 5탭·`v75` 숨김 카드 6개 유지), `sw.js` v77 + `/mark/` 프리캐시

### Data
- 국내 유통 **3,883건**: 2026-12-15 재수신 엑셀 `누진마크 전체` 시트 원문 그대로(제조사·제품명·굴절률·소비자가·누진대·누진마크 6열). 기존 `option-pro/markings-v2.js` 와 **전수 대조 결과 차이 33행** — 모두 `누진대` 가 빈칸 대신 `-` 로 적힌 행(값 자체는 동일)
- 해외 **900건**: Clic-Optic 공개 카탈로그 수집분(값 변경 없이 이식) · 합계 **4,783건 · 30개 제조사**
- **공식 카탈로그 대조를 마친 항목은 0건** → 모든 카드가 `카탈로그 확인 필요`, 국내 3,883건만 `국내 유통 · 원문 대조` 보조 배지(엑셀 원문과 전수 대조 근거)
- 참고처 `http://smartweb.eyeyes.com/Webchain/SmartGuide/Catalog` — 루트 403.14, `Catalog/` 403, `Catalog.asp`·`default.asp`·`login.asp` 404, HTTPS(443) 미응답 → **접근 가능한 공개 정보 없음**(추측 데이터 미사용)

### Acceptance Criteria
- [x] `/mark/` 390×844 · 1440×900 × KO/EN/中文 콘솔·페이지 오류 0, 가로 넘침 0px, 외부 요청 0건
- [x] 카메라 미지원/권한 거부/카메라 없음 폴백에서 안내 + 검색 정상 · 접기 시 `track.stop()`
- [x] 도형 버튼 입력·기호 정규화(✱=*·◯=○)·다중어 AND·제조사/굴절률/MFH/출처/검증 필터·빈 결과 초기화·더 보기·복사
- [x] 카드마다 SVG 도식 + 누진대·MFH·굴절률·재질·유형·검증 배지, 값 없으면 `미기재`
- [x] `/fx/` ↔ `/mark/` 왕복(3언어 × 2뷰포트), `/fx/` 5탭·숨김 카드 6개·하단 요약 바 회귀 0

### Test Result (2026-12-15, 로컬 Playwright Chromium)
- `work/kkabi-mark-shots/verify.py` · `verify_extra.py` — **실패 0** (상세 수치는 `AI/CHANGELOG.md`)
- 스크린샷: `work/kkabi-mark-shots/mark-{390,1440}-{ko,en,zh}-{top,cards}.png`, `mark-390-ko-{brandfilter,filters,empty,shapezero,camfallback,camdenied,clic-card}.png`, `mark-390-cam-{stub,hcneg}.png`, `mark-1440-nocam.png`, `fx-{390,1440}-header.png`

### Final Result
- 브랜치 `feat/mark-progressive-finder` → **PR 제출**(`sw.js` v77). `main` 병합·배포는 까비 담당

---

## 이전 Task (2026-12-13~15, 완료)

- 기준 커밋: `01557cf` (`main`, `sw.js` v66) · 진단: `work/fx-review/fx-review.md` (2026-12-13 11:30)

`/fx/` 베타 **P0 4건 + P1 9건 정리 — 고객 노출 수치·오프라인·모바일 손**
- 담당 분담
  - **까비(우리)**: Task A(P0 수치 3건) · Task B(`/fx/` 단독 오프라인·설치) · Task C(모바일·모달 CSS) · `AI/` 문서·`sw.js` 배포
  - **까바(`@kkaba1`)**: Task D(설계·수치 일관성 — PR #25) 구현·제안 · 병합 후 검수·문서·배포는 까비
  - **ChatGPT**: 요구사항 문구 확정·QA 15항목 검수 · **Muse**: 탭바·모달 규격 시안

## Goal
매장에서 손님 앞에 그대로 띄워도 **틀린 숫자가 나오지 않고**, Wi-Fi가 약해도 **화면이 살아 있게** 만든다.

## Requirements

### Sprint 1 — Task A: 고객 노출 숫자 3건 (✅ 2026-12-13 완료, `main` 배포)
- **P0-1** 견적 「환율 계산기에 적용」이 `KRW→KRW`로 끝나던 문제 — `to`가 `KRW`면 마지막 외화(기본 `USD`)로 전환, 토스트에 환산 결과 표시
- **P0-2** 계산기 `%` — `+`/`−` 뒤는 직전 피연산자 기준(`200+10%`=220, `200000−10%`=180000), `×`/`÷` 뒤는 `÷100`(`200000×10%`=20000, `200000÷10%`=2000000)
- **P0-3** 환율 상태 **LIVE / CACHED / UNAVAILABLE** — 캐시면 시각 배너+재시도, 캐시도 없으면 오류 배너+재시도+**계산·견적 환산 잠금**, 200이라도 JSON 파손·`null`·`0`·음수·8초 타임아웃은 실패 처리

### Sprint 2 — Task B: `/fx/` 단독 오프라인·홈화면 설치 (✅ 2026-12-13 완료, `main` 배포)
- `fx/manifest.webmanifest` 신규(`start_url: "./"`, `scope: "/kkabi-office/fx/"`, `name: "까비 렌즈 도구"`, `short_name: "렌즈도구"`), `<head>` manifest 링크, `../sw.js` 등록, `sw.js` `ASSETS`+`v67`

### Sprint 2 — Task C: 모바일·태블릿 손·눈 (✅ 2026-12-13 완료, `main` 배포)
- **P1-1** 430 이하 탭 높이 **44px**·글자 **11px**·비활성 대비 **7:1**(#4b5563)
- **P1-6** 320 EN 통화 선택창 8px 넘침 → 0 (`max-width:min(220px,100%)` + `min-width:0` + `flex-wrap`)
- **P1-7** 한미 표가 넘칠 때만 오른쪽 그림자 + **「↔ 옆으로 넘겨 보세요」** 안내(표 위, 언어 전환 반영)
- 가격셀 44px · 환율 기준 시각 `12.13 11:59` 형식

### Sprint 2 — 남은 것: 모달 (P1-8)
- 좌·우 비교 모달 하단 안내문이 4뷰포트 모두 화면 밖 — 데스크톱(≥1024) 2단, 모바일은 안내문을 스펙표 위로. CSS 구조 변경이 커서 단독 커밋으로 진행

### Sprint 3 — Task D: 설계·수치 일관성 (✅ 2026-12-13 완료, `main` 병합 `653986a`, `sw.js` v69 — 까바 PR #25 `5f71f52`)
- **P1-3** 도수(Rx)·설계 탭·두께 카드가 **같은 처방 한 벌(`fx_thk_state`)** 을 읽고 씀 — 어느 화면에서 만져도 세 화면이 같은 프레임에 갱신(양방향)
- **P1-4** 768 태블릿 설계 720px부터 두 칸 — 무대는 왼쪽 칸(356.7px)을 채우고 높이 `clamp(300px, 40vh, 420px)`, 오른쪽에 수치 2열·계산 단계·슬라이더가 첫 화면에 들어옴
- **P1-5** 세 화면 기본 처방 통일(1.56 중굴절 / Sph −10.00 / Cyl 0 / Add +2.00 / 테(A) 50 / DBL 18 / PD 64 / BC 자동 0.50), Add는 가장자리 두께에 더하지 않고 **설계 보정**으로만, mm·D 표기는 `unitSpace()` 규칙(ko 붙여쓰기 / en·zh 띄어쓰기)
- 두께 라벨 분리 — 두께 비교 탭 `1.56 중굴절 · 예상 가장자리 두께 7.6mm` / 설계 탭 `기본 예상 두께 7.6mm + 설계 보정 +0.7mm = 설계 기준 두께 8.3mm` + 안내 문구
- DBL 행에 편심 실시간 표시(`편심 2.0`), 수치 카드 아래 계산식 `편심 = (A 50 + DBL 18 − PD 64) ÷ 2 = 2.0mm`, 슬라이더 `aria-valuetext` 단위 포함

### Sprint 4 — 정리
- **P1-2** 해시 딥링크·뒤로가기 · **P1-9** 이미지 1.06MB 즉시 로드·`user-scalable=no` · P2 8건

### Sprint 5 — 호야 One Consulting 상담 기능 4종 (✅ 2026-12-14 완료, `main` 병합 `934a4f1`, `sw.js` v72 — 까바 PR #27)
- **원·중·근 한 장면 실사 시뮬레이터** (`#sceneCmpCard`): `scene-near-far.webp` 기반 좌(`G4`)·우(`G7`) 등급 비교, 블러 ↔ 등고선 토글
- **두께 시뮬레이터 고도화**: `단면` | `정면 모눈` 토글(근시 바렐·원시 핀쿠션·난시 `axis` 타원 변형) 및 `effD = max(|Sph|, |Sph+Cyl|)` 기준 추천 굴절률 배지(`1.56`~`1.74`)
- **상담용 `✏️ 펜 메모(주석)` 모드**: 전체 화면 투명 캔버스(`PointerEvent`), 색상 3종·굵기 2종·되돌리기·전체 지우기·✕ 닫기
- **5축 시야 막대 그래프**: `#rangeScores`와 `#gradeDetail`에 5번째 축 `적응 속도`(`scoreAdapt`) 추가 (기존 1~4축은 `LENS_CATALOG` 및 3개 언어 문구와 일관 유지)

### Sprint 6 — 단초점 렌즈 왕복·입력값 유지·하단 견적 요약 바 (⏳ 2026-12-15, PR 검수 대기, `sw.js` v76)
- **P0-1 상호 왕복 숏컷**: `/fx/` `#svShortcut` ↔ `/single-vision/` `#kcShortcut` — `href` 를 상태 변경 때마다 쿼리와 함께 갱신(새 탭·우클릭 동일)
- **P0-2 입력값 유지**: `sph`·`cyl`·`axis`·`add`·`pd`·`frame`(`a`/`frameA`)·`lang` 을 URL 쿼리로 주고받고, 받는 쪽은 복원 후 두께·설계·도수모드·견적을 즉시 재그림. 양쪽 같은 규격·같은 클램프
- **P0-3 하단 고정 견적 요약 바**: `/fx/` 견적 탭에서 견적 영역이 화면에 온전히 보이지 않을 때 하단 고정(`브랜드·굴절률·GRADE·옵션 · 합계`), 클릭 시 견적 영역으로 스크롤, KO/EN/中文
- Acceptance: `/fx/` → `/single-vision/` → `/fx/` 왕복에서 값이 그대로, 비정상 파라미터는 클램프, 390/1440 콘솔 오류 0·넘침 0px, `v75` 숨김 카드 6개 유지

## Do Not
- 가격표·렌즈 스펙·두께/설계 수치(`cap`·`formula`·`BLUR_GAIN`·`VIS_GAIN`·`sag`) 변경 금지 — 수치 모델 변경은 사용자 확인 후
- 기존 `localStorage` 키 이름·스키마(`fx_amount`, `fx_from`, `fx_to`, `fx_rates_cache`, `fx_tab`, `lens_sel` 등) 변경 금지 — 추가 키만 허용(`fx_to_foreign`)
- 까바가 잡고 있는 `#panelDesign`·`dsn*` 구간 동시 수정 금지(Task D 병합 후)
- `sw.js`를 두 사람이 동시에 고치지 않기 — 배포 담당(까비) 1명이 버전 상향까지 맡음
- 확인되지 않은 렌즈 스펙·직원 정보·개인정보를 코드에 넣지 않기

## Files to modify
- `fx/index.html` (JS 3구역 + `<head>`), `fx/manifest.webmanifest`(신규), `sw.js`(v67 → Task D v69)
- Task C: `fx/index.html` 상단 `<style>` 위주 + 소량 JS
- Task D: `fx/index.html`(`#panelDesign`·`dsn*`·`thk*`·`dlRx*`), `sw.js`(v69) — `dinner/`·`/lens/` 무변경
- `AI/CURRENT_TASK.md`, `AI/UX.md`, `AI/TECHNICAL.md`, `AI/DESIGN.md`, `AI/CHANGELOG.md`

## Acceptance Criteria
- [x] 견적 200,000원 적용 직후 `from=KRW`, `to≠KRW`, 받는 금액이 실제 환산값, 새로고침 후에도 유지
- [x] `200+10%`=220 · `200000−10%`=180000 · `200000+10%`=220000 · `200000×10%`=20000 · `200000÷10%`=2000000 · `1÷3`=0.33333333 · `(1+2)×3`=9
- [x] API 차단 + 캐시 없음: 오류 문구 즉시 표시, 결과 잠금, `[다시 시도]`로 복귀 / 캐시 있으면 저장 시각 표시
- [x] 새 프로필에서 `/fx/`·`/fx/index.html`만 열고 오프라인 새로고침 — 5탭·이미지 정상, SW `kkabi-office-v67`
- [x] 4뷰포트(1440/768/390/320) × KO/EN/中文 콘솔 오류 0, 가로 넘침 0, 기존 기능 회귀 0
- [x] 320 EN 넘침 0 · 430 이하 탭 44px/11px/대비 7:1 · 가격셀 44px · 한미 표 안내
- [x] Task D: 두께 7.6mm = 설계 기본 예상 7.6mm + 설계 보정 +0.7mm = 설계 기준 8.3mm · 세 화면 양방향 동기화 · 768 두 칸·슬라이더 첫 화면 · DBL 편심 계산식
- [ ] (후속 소PR) 320px EN/中文 수치 카드·계산 단계 글자 잘림 3건, EN/中文 단면 툴팁 `8.3mm` 단위 띄어쓰기 — 까바 측 전달
- [ ] 좌·우 비교 모달 안내문 화면 안(P1-8) · 이미지 지연 로딩·확대 허용(P1-9)

## Test Result
- **Sprint 1~2 (까비, 2026-12-13, 로컬 http/https Playwright 91검사 중 89 통과)**
  - P0-1: 견적 200,000원 → `KRW→USD 141.29`, 토스트 `200,000원 → 141.29 USD로 환산했어요`, 새로고침 후 유지
  - P0-2: 위 15케이스 + 단독 `%`, `1/0`, `AC` 직후 `%`, 연속 `%%` 모두 NaN 없음
  - P0-3: 차단+무캐시 → 빨간 배너·재시도·`to` 공백·다중통화 `—`·견적 적용 `disabled` / 캐시 → 노란 배너·시각 표시·정상 계산 / 200+깨진 응답 4종 모두 잠금 / 재시도 후 LIVE 복귀
  - P0-4: 오프라인 `/fx/`·`/fx/index.html` 각각 5탭·이미지 33장 깨짐 0·콘솔 0
  - 매트릭스: 12조합 콘솔·페이지 오류 0. 남은 2건은 기존 결함(320 EN 8px 넘침)
- **Sprint 2 Task C (까비, 2026-12-13)**: 로컬 Playwright 5뷰포트×3언어 — 콘솔·페이지 오류 0, 가로 넘침 0(320 EN 8→0), 430 이하 탭 44px·11px·대비 7:1, 가격셀 44px, 한미 표 390/320 안내문·그림자, 오프라인 `/fx/`·`/fx/index.html`(SW v68·5탭·이미지 0), P0 회귀 0
- **Sprint 3 Task D (까비 검수·병합, 2026-12-13)**: 로컬 Playwright — 신규 `work/pr25/taskD.py` 24조합(1440·768·390·320 × KO/EN/中文 × 라이트/다크) **콘솔·페이지 오류 0, 가로 넘침 0**, 5탭 정상. 기본 처방 3화면 일치, 두께 탭 7.6mm = 설계 기본 7.6+보정 0.7=8.3mm, 양방향 동기화(설계 Sph −6 → 두께·도수 −6 / 두께 −3 → 설계 −3 / 도수 +2 → 설계 +2), DBL 24→편심 5.0·DBL 14/PD 76→−6.0, 768 두 칸(무대 356.7px·svg 409.6px·슬라이더 첫 줄 y=589.7), i18n 키 집합 일치·신규 키 7종 3언어 존재, 저장 키 이름·스키마 불변. 회귀: P0 스위트 95검사 중 93(2건은 캐시 v67 문자열 기대), Task C 79검사 0 실패. **남은 것**: 320px EN/中文 글자 잘림 3건·툴팁 단위 띄어쓰기 1곳(까바 후속)

## Final Result
- Sprint 1~2: `main` 커밋 (2026-12-13, `/fx/` P0 4건 — Task A·B + `sw.js` v67) — 라이브 `https://narcionv-dev.github.io/kkabi-office/fx/`
- Sprint 2 Task C: `main` 커밋 (2026-12-13, `/fx/` 모바일 P1-1·6·7 + 가격셀·시각 표기, `sw.js` v68)
- Sprint 3 Task D: PR #25 병합 커밋 **`653986a`** (2026-12-13, `feat/fx-task-d-design-ux` `5f71f52` → `main`), `sw.js` v69 — 라이브 `https://narcionv-dev.github.io/kkabi-office/fx/` 반영 확인

## 이전 작업 (완료)
- `/dinner/` 1단계(D1~D4·D5-1·D11~D13·D21, 까비) → `main` 배포 · 2단계(D6~D10, 까바 PR) → `main` 병합(`01557cf` 직전), `sw.js` v65→v66. 상세는 `AI/CHANGELOG.md` 2026-12-13 항목.
