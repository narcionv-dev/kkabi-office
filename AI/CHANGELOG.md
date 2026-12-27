# 변경 이력 (CHANGELOG)

앞으로 모든 AI(ChatGPT · Muse · Pickle · Kling)와 작업자는 코드를 수정한 뒤 아래 형식으로 변경 이력을 남깁니다.

### 기록 형식
- **날짜**: YYYY-MM-DD
- **작업 내용**: 무엇을 추가·수정·삭제했는지 요약
- **변경 파일**: 수정/추가된 파일 경로
- **변경 이유**: 어떤 요청이나 문제 해결을 위해 작업했는지
- **테스트 결과**: 모바일/PC 레이아웃, 기능, 콘솔 에러 등 검증 결과
- **주의사항**: 캐시 버전, 남은 이슈, 다음 작업 시 참고할 점

---

## 2026-12-27 (`/mark/`·`/lens/` 모바일 접근성·가독성 UI/UX 개선 · `sw.js` v118)

- **날짜**: 2026-12-27
- **작업 내용**: 사용자가 `1순위 /mark/ + 2순위 /lens/ 같이 PR 진행 (추천)`을 선택해, 두 페이지의 모바일 기본기·접근성을 1단계로 정비했다(다른 페이지 무수정).
  - **`/mark/`**: ① `.lang-btn`·`.nav-btn`·`.copy-btn`·`.q-clear`·`.tg` 터치 타깃 최소 44px(기존 40~42px). ② 12px 미만 글자 1,466곳 → 0(표 헤더 10px, 카드 브랜드·배지·각인 코드 11px, SVG 도식 라벨 7.6~10.5px, 라벨·힌트 11.5px 등 전부 12px 이상, 도식 라벨 폭·상자 높이 보정). ③ 다크 대비: `--on-accent` 도입(다크 선택 칩·버튼 글자 #0f172a on #3b82f6 = 4.85:1)으로 `.chip.on`·`.cnt` 3.68:1 → 4.85:1, `.chip .cnt` opacity 제거, 라이트 `--text-sub` #6b7280 → #4b5563(보조문구 4.39~4.47:1 → 6.87:1+). ④ 빈 결과에 “찾는 각인이 아직 자료에 없나요? → GitHub에 제보하기” 1줄 추가(공개 저장소 이슈 새 작성 링크, 제목·본문 서식만 사전 입력, 개인정보 미포함, KO/EN/中文). ⑤ 검색어 URL 동기화: 입력·도형 패드·초기화·× 지우기 시 `history.replaceState`로 `?q=` 반영, 첫 로드 `?q=` 복원, 초기화 시 `?q` 제거, `popstate` 복원, 값은 `value`/`textContent`만 사용(XSS 안전).
  - **`/lens/`**: ① 320px 가로 넘침 33px(scrollWidth 353) → 0: ≤360px `.card` padding 12px·`.lens-table` `min-width:0`·행 머리 26px·헤더 자간·줄바꿈 보정. ② 320px `.ltc-chip` 41px → ≥44px(`.ltc-idx` `repeat(auto-fit, minmax(44px,1fr))`, `.ltc-chip` min-width 44px), `.grade-steps` `auto-fit/minmax(44px,1fr)`로 320px에서 줄바꿈(터치 44px 유지). ③ 다크 대비: `.gstep.on`·`.apply-grade-btn`·`.grade-tag`(현재 등급)·`.ltc-go`·`.price-cell.selected`·`.fee-chip.active`·`.key-eq` 등 흰 글자 on 파랑 3.68:1 → `--on-accent`(#0f172a) 4.85:1; `.apply-btn`은 `--good-fill`/`--on-good`(라이트 #047857+흰색 5.48:1, 다크 #34d399+#0f172a 9.29:1); 라이트 `.pros-title.pro/con` 3.46/2.93:1 → 5.04/4.61:1(다크 별도 #34d399/#f59e0b).
  - **`sw.js`**: `kkabi-office-v117` → **v118**(`ASSETS` 루트 셸 5개 유지).
- **변경 파일**: `mark/index.html`, `lens/index.html`, `sw.js`(v118), `AI/CHANGELOG.md`, `AI/CURRENT_TASK.md`, `AI/MAP.md`, `AI/TECHNICAL.md`
- **변경 이유**: UX/UI 감사(2026-12-27, `work/ux-audit/`)에서 나온 `/mark/`·`/lens/` 모바일 12px 미만·44px 미만·다크 대비 미달·320px 넘침·빈 결과 제보 경로 부재·검색어 URL 미동기화 항목을 1단계로 해소
- **테스트 결과**: esprima 인라인 스크립트 구문 검사 통과. **데스크톱 웹 기준(1280×800·1440×900 × 라이트/다크) `work/mark-lens-verify/verify_desktop.py` 72/72 통과** — `/mark/`·`/lens/` 페이지 가로 넘침 0(화면 밖 요소 0), 12px 미만 0, 44px 미만 버튼 0, 대비 미달 0(다크 12→0·4→0, 라이트 5→0·2→0), 콘솔/페이지 오류 0. `/mark/` 데스크톱 흐름: 결과 2열 그리드, `?q=DIO` 복원(239건 중 24건 표시)·URL 유지, 입력→URL 반영, 초기화→`?q` 제거, 빈 결과 제보 링크(44px·GitHub 이슈 URL·새 탭·3언어), 펼침(필터·레이아웃·가격) 상태 라이트/다크 0 결함. `/lens/` 데스크톱: 2열 레이아웃·한미 5열·등급 적용·가격 선택·두께 계산 상태 포함 0 결함. 모바일 기본 확인 `verify.py` **96/96 통과**(320×640·390×844 × 라이트/다크 — 넘침 0, 12px 미만 0, 44px 미만 0, 대비 미달 0, `?q=` XSS 미실행). 스크린샷 `work/mark-lens-verify/shots/`.
- **주의사항**: `sw.js` **v118**. 이미 방문한 기기는 새 SW 활성화 후 새 화면을 받는다. `/mark/` 제보 링크는 공개 저장소 `narcionv-dev/kkabi-office` GitHub 이슈 새 작성 화면으로 연결된다(제목 `[누진 마크 제보]`, 본문에 제품명·제조사·각인 코드·찾는 방법만 적도록 안내, 개인정보 금지 문구 포함). `/fx/`·`/contact/`·`/dinner/`·`/hub/`·`/` 무수정.

## 2026-12-27 (`/dinner/` 명동점 12·1월 휴무표 최신본 대조 반영 · `sw.js` v117)

- **날짜**: 2026-12-27
- **작업 내용**: 사용자가 보낸 명동점 휴무표 최신 사진 2장(2026-12-27 18:25·18:26)을 31일 전수 대조해 `/dinner/` `DEFAULT_SCHEDULE`을 갱신했다. 22명 기본 명단·메모·규칙(경영자회의=현석 미출근, COO=용준 미출근, 12/15~31 규현 병가, 주말·공휴일 정상 영업)은 유지했다.
  - **12월**: 12/16 승연 반차·석현 조퇴, 12/20 대원·은찬 반차·가빈 07:30, 12/21 준호 반차, 12/23 용준 반차, 12/24 준혁 휴무·메모 `박나현생일`, 12/25 준혁 휴무, 12/27 대원→춘옥 휴무 교체, 12/28 춘옥→대원 교체·준혁 휴무·메모 `(도용실장님생일)`, 12/29 종원 조퇴 추가, 12/30 준혁 휴무·조퇴 종원 삭제.
  - **1월**: 1/1 동희→형묵, 1/2 형묵→동희, 1/4 지은→승연·준혁 추가, 1/5 승연→지은·규현 추가, 1/7·1/9·1/13·1/17·1/18·1/22·1/25·1/27 준혁 추가, 1/8·1/14·1/15·1/19·1/23·1/26·1/29 규현 추가, 1/8 메모 `룩스티카`, 1/9 조퇴 준섭, 1/12 규현 추가, 1/13·1/14 종원 `대전`, 1/14 메모 `케어링수주회`, 1/16 종원5·1/20 종원6·1/21 종원7·1/26 종원8·1/29 종원9로 정정, 1/29 조퇴 민균.
- **변경 파일**: `dinner/index.html`(`DEFAULT_SCHEDULE` 62일), `sw.js`(v117), `AI/CHANGELOG.md`, `AI/CURRENT_TASK.md`, `AI/MAP.md`, `AI/TECHNICAL.md`
- **변경 이유**: 사용자가 12-27 보낸 12월·1월 휴무표 최신 사진 2장(`attachments/2026-12-27/182525-878d1e26c2ba409b802580b1dfa81b02.jpg`·`182526-5fd3e28072824ac295b56631e024bb19.jpg`) 반영 지시
- **테스트 결과**: esprima 구문 검사 통과 · 로컬 Playwright `work/schedule-1227/verify.py` **42/42 통과**(390×844) — 대표 25일의 휴무 수·메모·반차/조퇴 태그·`종원 대전`·출근+휴무=22명, 가로 넘침 0, 콘솔 오류 0. `schedules/2026-12-off-schedule.md`·`schedules/2027-01-off-schedule.md`와 62일 전수 일치. 미니앱 2곳(`명동점 근무표 · 스페인어`·`명동점 저녁식사 체크`)도 같은 데이터로 갱신.
- **주의사항**: `sw.js` **v117**. 이미 방문한 기기는 새 SW 활성화 후 새 기본값을 받는다. 기기 `localStorage`의 `dinner_sched_v1` 수정값이 있는 날은 기본값보다 우선한다. 1월 표 원본의 도용 번호가 1/11 `도용5`·1/15 `도용5`로 겹쳐 보이는데(1/10 `도용3`), 표기 그대로 적었다.

## 2026-12-24 (`/fx/` 1단계 순수 UX 다듬기 — 시선 위계 · 점진적 노출 · 배지 절제 · 1줄 요약 바 · `sw.js` v116)

- **날짜**: 2026-12-24
- **작업 내용**: 사용자가 "다듬기부터 해줘"로 승인한 순수 UX 6대 개선안(노션 안건 `43f000b8-83c8-81e7-b9ce-f3370b5f1ad6` 하단 `[보강] 순수 UX 관점 핵심 개선안`)의 **1단계(시선 정리)**를 `/fx/`에 적용했다. 기능·계산식·데이터·가격표·프로모션 로직·탭 구조는 무수정.
  1. **시각 위계 3단(큰 핵심 수치 → 1줄 이유 → 연한 각주)** — `#lensQuoteBox`에 `display:flex; flex-direction:column`과 `order`만 적용해 `견적 합계`(12px, text-sub) → **`#lensTotal`**(`clamp(34px, 9.6vw, 44px)` · 800 · 390px에서 37.4px, 이전 34px) → `#lensSummary`(14px, text-sub) → 내역·외화·환율 각주(연하게) 순으로 재배치. `.quote-box` 배경·테두리 변수(`--quote-bg/--quote-border`, 라이트 #f3f7ff/#d9e5fb · 다크 #172338/#2c3e5f), 거래내역 `.bd-row b`·`quote-promo`는 한 단계 연한 각주 톤. 환율 탭 `.summary-bar` 테두리 제거13→14px 800 한 줄 결론. 설계 탭 `.dsn-float b` 14px(≤430 13px)·`.dsn-metric-v` `clamp(13.5px, 3.6vw, 16px)`(≤360 12px 유지). 데스크톱 ≥1024 `.card:not(.fold-card)` padding 20px · `.panel-title:not(.fold-title)` 16px · `.panel-head` 12px · `.lens-section` 18/14px.
  2. **점진적 노출(`<details class="ux-more">`)** — 기본 펼쳐져 있던 계산 근거·긴 설명을 `ⓘ … ▸` 접기 토글로 이동(내용·id·data-i18n 불변): 디자인 탭 `#dsnBasis`(`계산 근거 보기` — `#dsnDecentLine` 편심 식 + `dsnDesignNote` + `dsnNote` 사지타 근사, `dsnEstNote`는 연한 각주로 남김) · 실사 시야 카드 `details.viewer-more`(`catalog-note` 뷰어 설명) · 계산기 탭 `details.calc-more`(`calcTip` 환율 연동·키보드 안내) · 체험 카드 6개 `details.try-more`(시야 비교·안팎 시야·유해광선·변색·편광·가입도[hidden]). i18n 키 `uxCalcBasis`(계산 근거 보기 / How it's calculated / 查看计算依据)·`uxDetails`(자세히 보기 / Details / 查看详情) ko·en·zh 추가.
  3. **이모지·컬러 배지·테두리 절제** — 탭 5개(긴/짧은 라벨)·페이지 제목(`titleFx/Calc/Lens/Try/Design`)·헤더 숏컷·패널/카드 제목(`majorCurrencies`·`recentCalc`·`optTitle`·`frameTitle`·`viewerTitle`·`careTitle`·`nfrTitle`·`evTitle`·`blTitle`·`tryPhotoTitle`·`tryPolarTitle`·`tryAddTitle`·`thickTitle`·`curveTitle`·`aspTitle`·`ccpTitle`·`myoTitle`·`dsnTitle`·`dlTitle`)·모달 제목·`feeToggle`·`applyFrom`·`applyToFx`·`promoBannerEssilor`·확대 모달 제목 등 **44개 키의 ko/en/zh 정의 135곳 + HTML 대체문 38곳** 앞머리 이모지 제거(문구 텍스트 동일). `.fold-meta` 원색 파랑 빵 → 중립 칩(text-sub · chip-bg · 700). `.lens-promo` 파란 원색 → 차분한 앰버 노트(`--promo-bg/--promo-border/--promo-text`, 다크 별도 값). `#lensQuoteBox .quote-promo` 중립 점선.
  4. **하단 고정 견적 요약 바 1줄 정돈** — `.qbar-main`을 가로 정렬(라벨 text-sub + 요약 말줌임 + 20px/19px 총액), 그림자 완화, 라벨 원색 제거. 기존처럼 렌즈 탭에서 견적 영역이 화면 밖일 때만 뜨고 클릭하면 견적 영역으로 이동하는 동작 유지.
  5. **조작감·가독성** — `.dsn-row`·`.zone-toggle` 터치 높이 44px 보장, `.ux-more` 요약 44px 터치타깃·focus-visible·열림 상태 표시. 기존 `loading="lazy"` 34 · `decoding="async"` 34 유지.
  6. **`sw.js` v115 → v116** — `CACHE`만 올림, `ASSETS` 루트 셸 5개(`./`·`./index.html`·`./manifest.webmanifest`·`./favicon.svg`·`./icons/icon-192.png`) 그대로. 다른 페이지(`/lens/`·`/mark/`·`/contact/`·`/dinner/`·`/hub/`·`/`) 무수정.
- **변경 파일**: `fx/index.html`(+337/−164줄), `sw.js`(v116), `AI/CHANGELOG.md`, `AI/CURRENT_TASK.md`, `AI/MAP.md`
- **변경 이유**: 사용자 승인 `"다듬기부터 해줘"` — 손님 앞 상담 화면으로서 시선이 핵심 수치에 궁지 않고, 전문 용어·공식·장문 설명이 기본 화면을 어지럽히며 원색 배지가 많은 `/fx/`의 톤을 차분하게 정리하기 위해
- **테스트 결과**: 전/후 값 동일성 `work/fx-ux-stage1-verify/scenario.py` — main(`1aaaf01`)과 같은 32단계 시나리오(환율·수수료·계산기·브랜드 3종·옵션/환산·등급 7종·체험 6카드·설계 4굴절률/도수·EN/中文)의 출력 31그룹 전부 일치, 차이 1건은 의도한 프로모션 배너 이모지 제거뿐 → **계산값 변화 0**. 로컬 Playwright `verify.py` **107/107 통과** — 390×844·360×740·768×1024·1280×900·1440×900 × KO/EN/中文 + 390 다크: 탭 전환·모든 탭 가로 넘침 0·콘솔/페이지/HTTP≥400/요청실패 0, `ux-more` 기본 닫힘/열림/3언어/내용 보존, 위계(37.4 > 14 > 12px, 순서), qbar 1줄·넓이 넘침 0·클릭 이동, 44px 타깃(gstep/zone-toggle/apply/brand/price/dsn-row/tab), 탭·제목 이모지 0, `lazy` 34/`async` 34, `sw.js` v116·`ASSETS` 5개, 로컬 HTTPS SW 활성·v116 캐시·v115 정리. 스크린샷 43장 `work/fx-ux-stage1-verify/{before,after}_*.png`.
- **주의사항**: `sw.js` **v116** (7경로 공용). 이미 방문한 기기는 새 SW 활성화 후 새 화면을 받는다. 계산·가격·프로모션(`TRANSITIONS_PROMO`)·탭 로직 무수정. 2단계 후보: 대표값 원탭 칩 + `−`/`+` 스텝 버튼, 도수/Add 공통 처방 공유, 중복 컨트롤 통합.

## 2026-12-24 (`/mark/` DIO 공식 각인자료 재대조 — 신규 216행 · 기존 38코드 승격 · 15,407건 · `sw.js` v115)

- **날짜**: 2026-12-24
- **작업 내용**: 사용자가 첨부한 `누진마크_DIO공식자료_기존대조_후보_2026-12-24-*.xlsx`(`공식목록전체` 256행/163토큰)를 PR #62 병합 후 최신 `main`(15,191건 · 디오 124행/46코드) 기준으로 전수 재대조하고, 공식 근거로 확인되는 디오 각인만 반영했다.
  1. **공식 원자료 재확인** — `https://www.diolens.co.kr/find-the-lens-engraving-mark/` 페이지가 불러오는 `/wp-content/uploads/data.xlsx`(2026-12-24 내려받음, 256행)가 첨부 엑셀 `공식목록전체`와 **행 단위 완전 일치**. 공식 페이지에서 `AG` 검색 → `DIO Ator 1.60 Photo Pola Brown`·`Grey` 표시 확인.
  2. **기존 코드 겹침 40토큰(40행) → 행 추가 0 · 승격 38토큰(98행)** — `|디오|제품명|각인` OFFICIAL 키 38개를 `mark/markings.js` 에 추가(근거 `DIO 공식 각인마크 (2026-12-24)`). 기존 국내 디오 행(KIDS·FATI-FREE·FITI-FREE PLUS·PRO·SMART-PLUS PREMIUM·OPTIMA·OMNIA·네비게이터 다초점)의 원문 가격·누진대·굴절률은 그대로. **OPTIMA `DOK`·`DOM` 2토큰(8행)은 공식 표의 굴절률 표기(mid-index · 1.60)가 국내 원문(1.60 · 1.50)과 어긋나 승격 보류**(확인 필요 유지).
  3. **신규 216행(123토큰) → `mark/dio-official-2026.js`** — 공식 256행 중 기존 디오 코드와 겹치지 않는 행을 새 모듈(`window.OPTICIAN_DIO_OFFICIAL`)로 분리, `buildAll()` 의 `attachDioOfficial()` 이 국내(k) 행으로 합침. `b:"디오"` · `n`=공식 렌즈명 그대로 · `i`=렌즈명에 적힌 굴절률(1.60/1.67/1.74, 없으면 빈 값) · `ns:[각인]` · `tx:""` · 가격 필드 없음. 공식 표에 비측/이측 위치 표기가 없어 `posUnknown`(카드 `제품마크 … · 위치 미기재`)으로 표시.
  4. **교차브랜드 21행/15토큰** — 첨부 엑셀(12-21 스냅샷)의 16행/12토큰에 더해 최신 `main`에서 `AG`(Mega Optic)·`AT`(SHAMIR)·`INM`(IOT) 충돌이 새로 확인됐다. 타 브랜드 행은 하나도 덮어쓰지 않고 디오 브랜드 엔트리로만 분리(같은 코드 검색 시 타 브랜드 카드와 공존 확인).
  5. **제외** — `루나요약코드대조` 시트는 원문 표 없이 요약 토큰만 있어 이번 반영에서 제외(참고 메모만 보고). `WISEN` 6코드(18행)는 공식 표에 없어 기존대로 확인 필요 유지.
  6. **`sw.js` v114 → v115** — `CACHE` 만 올림. `ASSETS` 루트 셸 5개 유지(이미지·JS 추가 없음). `mark/dio-official-2026.js` 는 페이지가 요청할 때 런타임 캐시로 담김.
  7. **화면 계정 갱신** — `mark/index.html` 정적 숫자·`STATS.ev.dio`·`sourceStat` 3언어(DIO 공식 각인마크 {dio})·`dataNote`(국내 4,314 + 해외 11,093 = 15,407건 · 공식 자료 12종 · 공식 2,624 · 확인 필요 12,783).
- **변경 파일**: `mark/dio-official-2026.js`(신규), `mark/markings.js`, `mark/index.html`, `sw.js`(v115), `AI/CHANGELOG.md`, `AI/CURRENT_TASK.md`, `AI/MAP.md`, `AI/MASTER.md`, `AI/TECHNICAL.md`, `AI/MARK_COLLECTION.md`
- **반영 전후**: 화면 15,191 → **15,407건**(국내 4,098 → **4,314** · 해외 11,093 그대로) · 공식 확인 2,310 → **2,624**(DIO 314 = 승격 98 + 신규 216) · 확인 필요 12,881 → **12,783** · `OPTICIAN_MARKINGS_OFFICIAL` 1,974 → **2,228키** · 제조사 칩 **100개** 유지 · 디오 행 124 → **340**(코드 46 → **169**) · 공급가·원가 0건.
- **변경 이유**: 사용자 선택 `"최신 /mark/(15,191건) 기준으로 재대조 후 PR 반영 (추천)"` — 디오 공식 각인표 256행을 최신 DB와 다시 맞춰 신규 216행을 넣고, 기존 국내 디오 행 38코드를 공식 근거로 승격하되 충돌(OPTIMA DOK/DOM)은 보류하고 타 브랜드 데이터는 보존하기 위해
- **테스트 결과**: 데이터 불변식 `work/mark-dio-official/verify_data.py` **52/52 통과**(공식 256행 전수 대응·중복 0·기존 KR/CL 불변·키 +254·교차브랜드 15토큰·가격 없음). 로컬 HTTP Playwright `work/mark-dio-official/verify_play.py` **110/110 통과** — 390×844·1440×900 × KO/EN/中文 가로 넘침 0, 콘솔·페이지·HTTP 오류 0, `/mark/` 외부 요청 0, 신규 코드 `AG`·`FP6`·`DC3`·`NZ`·`INM` 카드(공식 확인 + DIO 근거 + 위치 미기재 + 가격 없음), 교차브랜드 `A3`·`AR`·`NZ`·`AG`·`AT`·`L3` 타 브랜드 공존, `DPM` 승격 4행(280,000원 보존), `DOK`·`DOM`·`D2K` 확인 필요 유지, 공식 확인 필터 2,624 · 확인 필요 12,783 · 국내 유통 4,314 · 제조사 디오 340, 도형 패드 9종, `/hub/`·`/fx/`·`/lens/`·`/dinner/` 스모크. 로컬 HTTPS 서비스워커 v115 캐시·`dio-official-2026.js` 런타임 캐시·오프라인 `/mark/` 15,407건·오프라인 AG 검색 확인.
- **주의사항**: `sw.js` **v115**(7경로 공용, `ASSETS` 5개 유지). 이미 방문한 기기는 새 SW 활성화(구버전 캐시 삭제) 후 새 데이터를 받는다. 디오 신규 행은 공식 표에 위치 표기가 없어 카드가 `위치 미기재` 이며, `DIO 공식 각인마크` 는 PDF 가 아니라 제조사 공식 웹 각인 찾기 데이터 파일이다. OPTIMA `DOK`/`DOM` 은 공식·국내 원문의 굴절률 표기가 달라 보류 상태다.

## 2026-12-24 (`/hub/` 「화면 복제 고정」 5번째 탭 신설 — 다운로드 3종 · 명령 복사 · 단축키 안내)

- **날짜**: 2026-12-24
- **작업 내용**: 사용자가 보내온 윈도우 화면 복제 고정 도구 묶음(`화면_복제_고정-*.zip` — `복제로_돌리기.bat`·`복제로_고정_작업등록.ps1`·`설명.md`)을 `/hub/`의 다섯 번째 탭 **「화면 복제」(`data-tab="display"`)** 로 추가했고, 이어서 `#55471` "사이트에서 누르면 자동으로 디스플레이복제가 되게 되는 키 만들수있어?" 요청으로 브라우저에서 `DisplaySwitch.exe`를 직접 실행할 수 없는 대신 쓸 수 있는 대안 2종을 같은 탭에 넣었다.
  1. **새 탭·패널 `#tab-display` / `#panel-display`** — 기존 4칸 탭 보드를 5칸(`grid-template-columns: repeat(5, ...)`)으로 바꾸고 `TAB_KEYS`에 `display`를 추가. 아이콘·탭 이름(`화면 복제` / `Display Clone` / `Display` / `屏幕复制`)·i18n 30여 키를 ko/en/zh에 추가. 좁은 화면에서 긴 영문 탭 이름(`Progressive`·`Single Vision`)이 넘치지 않게 `≤640px`에서 `html[lang="en"] .tab-name`을 `clamp(8.5px, 2.45vw, 13px)`로 줄이고, `≤400px` 탭 이름은 12.5px로 맞췄다.
  2. **원클릭 다운로드 3개** — `전체 묶음 (.zip)`(`download="화면_복제_고정.zip"` → `hub/assets/display-clone/display-clone-fix.zip`) · `복제로_돌리기.bat`(`download="복제로_돌리기.bat"` → `display-clone-now.bat`) · `복제로_고정_작업등록.ps1`(`download="복제로_고정_작업등록.ps1"` → `register-clone-task.ps1`). 파일은 영문 URL 이름으로 두어 Pages 호환을 지키고, 한국어 파일 이름은 다운로드될 때 저장된다.
  3. **`hub/assets/display-clone/` 4파일** — 원본 zip은 파일명이 UTF-8 플래그 없이 CP437로 저장돼 풀 때 깨지므로 `복제로_돌리기.bat`·`복제로_고정_작업등록.ps1`·`설명.md`를 이름 그대로 담은 **UTF-8 플래그(0x800) zip**으로 다시 묶었다. bat은 CRLF, ps1은 **UTF-8 BOM + CRLF**(Windows PowerShell 5.1이 한글 파일 경로 `복제로_돌리기.bat`을 CP949로 오독하지 않게), 내용은 원본과 동일. `README.md`는 `설명.md` 그대로.
  4. **대안 2종**(steering `#55471`) — **① 명령 복사 버튼**: `DisplaySwitch.exe /clone` 코드와 `명령 복사` 버튼(`#dcCopyBtn`) — 클립보드 복사(`navigator.clipboard` → `execCommand` 폴백) 후 라벨이 `복사됐어요!`로 바뀌고 `#dcCopyToast`(aria-live, 7초 후 숨김)에 "복사됐어요! Win + R → Ctrl + V → Enter를 누르면 바로 복제 모드로 바뀌어요." 표시. **② 내 PC 단축키 지정 카드**: `복제로_돌리기.bat` 바로 가기 → 속성 → `바로 가기 키`에 `Ctrl + Alt + D` 지정 4단계. `.reg` 커스텀 URL 프로토콜은 기본 포함하지 않고 "원하면 1회 등록도 가능하지만 보안 경고가 커서 기본으로는 넣지 않았어요"로만 안내.
  5. **핵심 사용법 카드 4개** — 즉시 복제(`Win+P` → 복제 · `Win+Ctrl+Shift+B`) · 로그인 시 자동(`Win+R` → `shell:startup` → bat 복사) · 예약 작업 등록(관리자 PowerShell `…\복제로_고정_작업등록.ps1`) · 원인 점검(Teams 회의실 모드 끄기 · 모니터 OSD/HDMI-CEC · 전체화면 앱 · 그래픽 드라이버) + SmartScreen(「PC 보호」) 주의 문구.
  6. **버튼·파일별 작업 설명 추가(PR #67, `#55503`)** — 다운로드 버튼 3개 안에 `dl-btn-desc` 1줄씩(zip = 가이드 `설명.md`+`.bat`+`.ps1` 패키지 · bat = 더블클릭 즉시 복제·`shell:startup` 자동 실행 · ps1 = 관리자 PowerShell 1회로 작업 스케줄러 등록), 명령 복사 아래 `dc_copy_note`(“다운로드 없이 급할 때… Win + R → Ctrl + V → Enter”). 단축키 카드에 `dc_key_tip`(`Ctrl + Alt + D` 설명) 1줄, 원인 점검 카드에 `dc_c1~4` 4줄(Teams 회의실 모드 · 모니터 OSD/HDMI-CEC · 전체화면 앱 · 그래픽 드라이버) 추가. 세 언어 번역 포함.
  7. **`sw.js` 무수정** — `v114`, `ASSETS` 루트 셸 5개 그대로. `hub/assets/display-clone/*`는 페이지가 요청할 때 런타임 캐시로 담긴다.
- **변경 파일**: `hub/index.html`, `hub/assets/display-clone/display-clone-fix.zip`·`display-clone-now.bat`·`register-clone-task.ps1`·`README.md`(신규), `AI/CHANGELOG.md`, `AI/CURRENT_TASK.md`, `AI/MAP.md`
- **변경 이유**: 사용자가 보낸 화면 복제 고정 도구를 안경원 허브에서 바로 받아 쓰게 하고, 사이트에서 한 번 누르면 복제 명령이 클립보드로 담기게 하며 키보드 단축키로 즉시 복제할 방법을 안내하기 위해
- **테스트 결과**: 로컬 HTTPS Playwright `work/hub-display-clone-verify/verify.py` **134/134 통과**(390×844·1280×900 포함 320/360/414/768/1024×3언어) — 탭 5개·display 패널/hash/keyboard(ArrowRight→display·Home)·다운로드 3종 실제 파일명·바이트(2,232B·115B·692B)·파일별 설명 3개·명령 복사 설명·단축키 설명·원인 점검 4줄·복사 버튼 클립보드 `DisplaySwitch.exe /clone`·토스트·누진 탭 `../fx/`·`../mark/` 링크·TAX FREE 모달+QR 로드·ko/en/zh 빈 번역 0·가로 넘침 0·탭 이름 셀 넘침 0·콘솔/페이지/HTTP 오류 0·SW v114 활성. zip UTF-8 플래그·CRLF·BOM·`Join-Path` 참조 일치, 인라인 JS `node --check` 통과.
- **주의사항**: `sw.js` **v114** 유지(7경로 공용). hub `index.html`이 바뀌었으니 이미 방문한 기기는 SW `navigate` 네트워크 우선으로 새 HTML을 받는다. Windows에서 bat/ps1은 SmartScreen 경고·실행 정책에 막힐 수 있어 「차단 해제」/관리자 PowerShell 안내를 화면에 넣었다. `.reg` 프로토콜 자동 실행은 넣지 않았다(원하면 별도 추가 가능).

## 2026-12-24 (`sw.js` 프리캐시 추가 축소 — 루트 셸 5개 · `sw.js` v114)

- **날짜**: 2026-12-24
- **작업 내용**: 사용자가 `/hub/` 경량화로 선택한 **① `sw.js` 프리캐시 축소(첫 로드 1.65MB → 약 100KB대)**를 반영했다. 기존 페이지 HTML/CSS/JS 기능·디자인은 수정하지 않았다.
  1. **`ASSETS` 17개 → 5개 (`v113` → `v114`)** — install 프리캐시에서 무거운 서브페이지 HTML(`/fx/index.html` 835KB · `/lens/index.html` · `/dinner/index.html` · `/contact/index.html` · `/hub/index.html` · `/mark/index.html`)과 서브 매니페스트(`fx/`·`dinner/`·`contact/`), 아이콘 3종을 빼고 **루트 셸 5개**(`./` · `./index.html` · `./manifest.webmanifest` · `./favicon.svg` · `./icons/icon-192.png`)만 남겼다. 프리캐시 용량 **1,730,796B(1.65MiB) → 117,139B(114.4KiB)**.
  2. **서브페이지는 런타임 캐시로** — `navigate` 네트워크 우선 → 성공 응답을 같은 `kkabi-office-v114` 캐시에 저장(기존 그대로)하고, 같은 화면의 짝 주소(`/hub/` ↔ `/hub/index.html`)도 함께 담도록 `altUrlFor()`를 추가했다. `fallbackFor()`의 6개 경로(`/dinner/`·`/fx/`·`/lens/`·`/contact/`·`/hub/`·`/mark/`) 오프라인 폴백은 글자 그대로 유지했다.
  3. **첫 방문 1회로 오프라인 사용 대비(`cacheOpenClients`·`warmPageAssets`)** — 첫 방문에는 서비스워커가 아직 페이지를 제어하지 않아 그 화면이 `fetch` 핸들러를 거치지 않는다. 그래서 `activate`에서 `clients.claim()` 직후 현재 열린 창의 문서 1건을(캐시에 없으면) 런타임 캐시에 담고, 그 HTML이 바로 받는 같은 출처 자원(`<link rel=manifest|icon|stylesheet|preload>` · `<script src>` · `loading="lazy"`가 아닌 `<img src>` — 예: `/hub/assets/tax-refund-qr.png`)만 함께 담는다. lazy 이미지·외부 출처는 건드리지 않는다.
  4. **`CACHE` `kkabi-office-v113` → `kkabi-office-v114`** · `activate` 구버전 캐시 정리 · `skipWaiting()`/`clients.claim()` · cache-first 자산 캐시 · 오프라인 비-문서 미스 `Response.error()` 유지. `hub/index.html` 등 페이지 파일 무수정.
- **변경 파일**: `sw.js`(v114), `AI/CHANGELOG.md`, `AI/CURRENT_TASK.md`, `AI/TECHNICAL.md`, `AI/MAP.md`
- **변경 이유**: `/hub/` 첫 방문만 해도 프리캐시로 6개 서브페이지 전체(1.65MiB)를 내려받던 것을 루트 셸(114.4KiB)만 받도록 줄이고, 방문한 페이지만 런타임 캐시로 담아 오프라인 지원을 유지하기 위해
- **테스트 결과**: esprima 구문 검사 통과. 로컬 HTTPS Playwright `work/sw-slim-verify/verify.py` **43검사 · 실패 0** — v114 프리캐시 5개(117,139B)·구버전 v113 캐시 삭제·`/hub/` 첫 방문 문서+QR 런타임 캐시 저장·무거운 서브페이지/서브 매니페스트 프리캐시 0·install 서버 히트 5건·1회 방문 후 오프라인 `/hub/` 재오픈·`/hub/index.html` 오프라인 열림·오프라인 루트 `/` 열림·미방문 `/dinner/` 오프라인 미열림(예상)·`/fx/` 첫 방문 문서 런타임 캐시·체험 탭 이미지 `/fx/assets/*` 런타임 캐시(6장+)·오프라인 `/fx/` 재오픈+견적 400,000+체험 이미지 로드·제어 중 `/lens/` 방문 navigate 캐시 저장+오프라인 재오픈·콘솔·페이지 오류 0·서버 404 0. 실측 `work/sw-slim-verify/measure.py`(로컬 HTTPS 1280×900, `/hub/` 첫 로드): 요청 **20 → 10건**, 전송 바이트 **1,834,432B(1.75MiB) → 323,276B(315.7KiB)**, install 프리캐시 **17 → 5개(1,730,796B → 117,139B)**.
- **주의사항**: `sw.js` **v114**(7경로 공용). 이제 서브페이지 HTML도 프리캐시하지 않으므로 **한 번도 방문하지 않은 서브페이지는 오프라인에서 열리지 않는다** — 온라인에서 1회 방문하면 문서(와 첫 화면 자원)가 런타임 캐시에 담겨 다음부터 오프라인에서 열린다. 실측의 `/hub/` 첫 로드 323KB에는 활성화 직후 현재 화면을 런타임 캐시에 담는 재요청(문서 90,635B+QR 8,675B)이 포함된다(로컬 서버는 HTTP 캐시 헤더가 없어 실제 전송으로 잡힘, 운영 GitHub Pages에서는 HTTP 캐시로 흡수될 수 있음).

## 2026-12-23 (`/fx/` 첫 진입 속도 P0 최적화 — 프리캐시 176→17개 · 이미지 34장 lazy · `sw.js` v113)

- **날짜**: 2026-12-23
- **작업 내용**: 사용자 "일단 최적화 진행해" 지시로 `/fx/` 첫 진입 속도를 줄이는 P0 최적화를 적용했다. 기존 기능·디자인·데이터·오프라인 기본 동작은 유지한다.
  1. **`sw.js` 프리캐시 축소 + 런타임 캐시 (`v112` → `v113`)** — 6개 페이지의 이미지·데이터까지 담던 `ASSETS` 176개를 **최소 공용 셸 17개**(`./`·루트 `index.html`·매니페스트 4·`favicon.svg`·공용 아이콘 4·7개 페이지 `index.html`)로 줄였다. 나머지 같은 출처 정적 자산(`/fx/assets/*`·`/lens/assets/*`·`/contact/assets/*`·`/mark/*.js`·`/mark/varilux-symbols/*`·`/hub/assets/*`)은 fetch 핸들러의 **cache-first 런타임 캐시**(페이지가 처음 요청할 때 같은 `kkabi-office-v113` 캐시에 저장)로 옮겼다. `res.ok && res.status === 200`인 응답만 캐시하고, 오프라인에서 캐시에 없는 이미지·스크립트 요청에는 HTML 문서 대신 `Response.error()`를 돌려준다. `navigate` 네트워크 우선·`fallbackFor()` 오프라인 폴백·`activate` 구버전 캐시 정리·`skipWaiting`/`clients.claim`은 그대로다. 참조 0건이던 `glare-road.webp` 항목은 `ASSETS`에서 함께 사라졌다.
  2. **`fx/index.html` 이미지 34장 전부 `loading="lazy"`** — 첫 탭(`panelFx`)에는 사진이 없어 `<img>` 34장 전부(렌즈 2·체험 28·크게보기 모달 4)에 `loading="lazy"`를 붙였다(`decoding="async"`는 이미 전부 있어 유지). 함께, 초기화 때 숨겨진 체험 탭의 코팅 비교 장면 4장(약 576KB)을 `new Image()`로 미리 받던 것을 **체험 탭을 처음 열 때 한 번**(`switchTab` → `coatPreloadScenes`)으로 미뤘다.
  3. **`fx/assets/` 미참조 `.jpg` 4장 삭제** — 저장소 전체 전수 검색으로 `fx/assets/scene-car.jpg`(116,534B)·`scene-near-far.jpg`(131,647B)·`scene-road.jpg`(180,525B)·`scene-water.jpg`(166,387B)가 어디에서도 참조되지 않음을 확인해 삭제했다(합 595,093B · `fx/assets/` 32개 4.41MB → 28개 3.84MB). `scene-daily.jpg`·`scene-drive.jpg`(`<picture>` fallback)·`scene-street.jpg`·`coat-night/scratch/fingerprint.jpg`(webp 오류 시 `.jpg` 폴백)는 그대로 두고 런타임 캐시로 넘겼다.
  4. **에실로 GRADE 5~7 `Transitions` 프로모션(읽기 전용 점검)** — 수동 하드코딩이 아니라 날짜 자동 전환이다. `TRANSITIONS_PROMO.endsAt = "2027-01-01T00:00:00+09:00"`·`transitionsPromoOn()`(`Date.now() < endsAt`)으로 12월에는 +110,000원, 2027-01-01 00:00(KST)부터는 `LENS_OPTIONS.transitions.price`(+200,000원)로 자동 전환되고 배너·옵션 문구·견적 안내(`renderLensPromo`)도 함께 바뀐다. 수정은 하지 않았다.
- **변경 파일**: `sw.js`(v113), `fx/index.html`, `fx/assets/scene-car.jpg`·`fx/assets/scene-near-far.jpg`·`fx/assets/scene-road.jpg`·`fx/assets/scene-water.jpg`(삭제), `AI/CHANGELOG.md`, `AI/MAP.md`, `AI/CURRENT_TASK.md`, `AI/TECHNICAL.md`
- **변경 이유**: `/fx/`를 처음 여는 사용자가 프리캐시 176개(12.78MiB)와 숨은 탭 이미지 9개(약 1.19MB)를 함께 받던 것을 줄여 첫 진입을 빠르게 하고, 페이지 하나를 고칠 때마다 전체 176개를 다시 받던 갱신 비용을 없애기 위해
- **테스트 결과**: esprima 구문 검사(`sw.js`·`fx/index.html` 인라인 스크립트) 통과. 로컬 HTTP Playwright `work/fx-p0-perf/verify_p0.py` **88/88 통과** — 390×844·1440×900 `/fx/` 5탭 전환·환율/계산(7×8=56)/렌즈 견적(1.6 GRADE5 400,000 → +Transitions 510,000 → +안경테 560,000 → 호야·한미·초기화·EN 금액 유지)/체험(이미지 28장·모달 이미지)·설계(굴절률 전환·두께) · 초기 이미지 요청 0 · 이미지 로드 404 0 · 콘솔·페이지 오류 0 · 390px 가로 넘침 0 · `coat-night.webp` 차단 시 `.jpg` 폴백 성공 · `/`·`/lens/`·`/dinner/`·`/contact/`·`/mark/`·`/hub/` 스모크 오류·404 0. 로컬 HTTPS Playwright `work/fx-p0-perf/verify_sw.py` **23/23 통과** — v113 프리캐시 17개·구버전 v112 캐시 정리·초기 이미지 요청 0·install 서버 히트 17건·탭을 연 자산은 런타임 캐시 저장·재방문 cache-first(자산 서버 히트 0)·오프라인 `/fx/`(견적 포함)와 `/`·`/lens/`·`/dinner/`·`/contact/`·`/hub/`·`/mark/` 열림. 실측(로컬 HTTPS, 1280×900): `/fx/` 첫 로드 요청 **188 → 20건**, 이미지 요청 **9 → 0건**, 프리캐시 **176개(12.78MiB) → 17개(1.65MiB)**.
- **주의사항**: `sw.js` **v113**(7경로 공용). 이제 오프라인에서 이미지를 보려면 해당 탭·페이지를 온라인에서 한 번 열어 캐시에 담아 둬야 한다(HTML은 프리캐시·오프라인 폴백 그대로). 새 페이지를 추가할 때는 HTML·매니페스트·공용 아이콘만 `ASSETS`에 넣으면 되고, 이미지·데이터 JS는 따로 등록하지 않는다. `fx/assets/scene-road.webp`(참조 0건)는 이번 범위 밖이라 남겨 두었다.

## 2026-12-23 (`/dinner/` 기본 근무 인원 22명 — 준혁 님 합류 · `sw.js` v112)

- **날짜**: 2026-12-23
- **작업 내용**: 사용자가 "저녁식사앱이랑 일정표에 준혁이라는 이름넣어 / 이제 같이 추가적으로 근무하는사람이야"라고 지시해 2026-12-23 명동점 근무 인원을 21명 → **22명(`준혁`)**으로 갱신했다.
  - `dinner/index.html`: `DEFAULT_MEMBERS`에 `준혁` 추가(가나다순 `준섭`과 `준호` 사이, 총 22명). 기존 휴무표·규현 병가(12/15~31)·메모 데이터는 무수정.
  - 하드코딩 인원 문구 정정: `기본 명단 21명으로 되돌렸어요` → `22명`, 미등록 날 주석 `21명 명단` → `22명`.
  - `sw.js`: `kkabi-office-v111` → `kkabi-office-v112`.
  - 미니앱 `명동점 저녁식사 체크`(`MEMBERS`)·`명동점 근무표 · 스페인어`(`STAFF`, `현원 22명`)에도 같이 반영.
- **변경 파일**: `dinner/index.html`, `sw.js`(v112), `AI/CHANGELOG.md`, `AI/MAP.md`, `AI/TECHNICAL.md`
- **변경 이유**: 2026-12-23 신규 합류 인원 반영 — `/dinner/`·미니앱 2곳·`schedules/`의 명단을 22명으로 일치
- **테스트 결과**: esprima 구문 검사 3파일 통과 · 로컬 HTTP Playwright(`work/junhyuk-verify/verify_local.py`) **23/23 통과** — 12-23 출근 15·휴무 7·전체 22명·`준혁` 출근 명단 표시, 01-01 출근 16·신정, 01-12 COO회의 출근 16, 12-25 성탄절·규현 병가 유지(출근 16), 12-31 출근 15, 기본 명단 되돌리기 토스트 22명, 390×844·1440×900 가로 넘침 0·콘솔 오류 0. 미니앱 2곳 `준혁` 렌더·`현원 22명`·오류 0.
- **주의사항**: 기기 `localStorage`에 직접 수정한 `dinner_members_v1` 명단이 있으면 기본 명단보다 우선하므로, 명단을 고친 기기에서는 `⚙️ 근무표 관리 → ③ 멤버 명단 → 기본 명단으로 되돌리기`(22명)가 필요하다. 1월 표에는 `준혁` 휴무 표기가 없어 1월 출근 인원은 22명 기준으로 계산된다.

## 2026-12-23 (`/mark/` OptoGrid 97건 재대조 → 미수록 후보 3행 — 확인 필요 · 15,191건 · `sw.js` v111)

- **날짜**: 2026-12-23
- **작업 내용**: `누진마크_OptoGrid_1차미일치후보_2026-12-22.xlsx`(시트 `후보_97행` 97행 · `설계별_31` 31설계)를 PR #56 병합 후 `main`(15,188건)과 전수 재대조해 **미수록 3행**만 `OPTICIAN_MARKINGS` 말미에 `확인 필요`로 추가했다. OptoGrid 2차 DB(ABDO 2018·2020 참고표 전사)이므로 `OPTICIAN_MARKINGS_OFFICIAL` 키 추가 0(공식 승격 금지).
  1. **97행 분류** — 기일치 94행(92행 코드+굴절률 일치 · 2행 기존 행에 굴절률 미기재로 코드 일치 — SA Xcel `CCCO` · Image Decentered Poly Polarised `D`) · 완전 신규 3행. 기일치 94행 = ABDO 2018 PDF 공식 확인 91행(PR #53 CZV 48행 + PR #55 Signet Armorlite 43행·Younger Optics 18행 중 해당분 포함) + OptoGrid `SPU53`/`SI353`/`DI353` 확인 필요 3행.
  2. **완전 신규 3행(확인 필요)** — `Signet Armorlite` `Kodak Precise Digital` `KPD` · `Kodak Unique HD` `KU HD` · `Kodak Easy` `KEY` (`s:"OptoGrid"`, 굴절률·피팅 크로스 없음 → 빈 값). 같은 코드가 다른 브랜드 포함 어디에도 없음.
  3. **31설계** — 28설계 전부 기존재 · 2설계 부분(Kodak Easy 6/7 · Kodak Precise Digital 4/5) · 1설계 0/1(Kodak Unique HD).
  4. **`mark/index.html`·`sw.js`** — 정적 meta·부제·dataNote를 **15,191건 · 국내 4,098 + 해외 11,093 · 100개 제조사 · 공식 확인 2,310 / 카탈로그 확인 필요 12,881**로 갱신, `sw.js` `kkabi-office-v110` → **v111**.
- **변경 파일**: `mark/markings.js`, `mark/index.html`, `sw.js`(v111), `AI/MARK_COLLECTION.md`, `AI/CHANGELOG.md`, `AI/CURRENT_TASK.md`, `AI/TECHNICAL.md`, `AI/MASTER.md`, `AI/MAP.md`
- **변경 이유**: 주민균 님 비서가 전달한 OptoGrid 미일치 후보 97건을 최신 `main` 기준으로 재대조하고, 기존 PR #56 관례(2차 DB 후보는 `확인 필요`로 추가)대로 미수록 3행만 PR로 준비(자동 병합 금지, 까비 검수 후 병합).
- **테스트 결과**: `work/mark-optogrid-3/verify_optogrid3.py` — 데이터 불변식(국내 3,883·기존 해외 11,090행·OFFICIAL 1,974키 리터럴 바이트 동일, 신규 3행, 중복 0, 전부 OFFICIAL 키 없음) + 390×844·1440×900 × KO/EN/中文 브라우저 검증. 상세 결과는 PR 본문·`drafts/optogrid-97-recheck-20261223.md`.
- **주의사항**: `sw.js` **v111**. 3행 모두 `확인 필요` — ABDO·ZEISS 공식 자료로 확인되기 전에는 `공식 확인`으로 승격하지 않는다. `KPD`·`KEY`는 기존 제품명(Kodak Precise Digital · Kodak Easy)의 추가 각인 후보이고 `KU HD`는 기존 Kodak Unique DRO HD와 이름이 비슷한 별도 후보다.

- **2026-12-22 `/hub/` 노션 `UX/UI 창고` 감사 → UI/UX 개선 6가지 (`sw.js` v110)**: 노션 `UX/UI 창고`(Laws of UX·Bento Grids·Design Spells·Ripplix·Mobbin·Dark Mode Design 등 46개 레퍼런스)를 기준으로 `/hub/`를 감사해 체감 효과가 큰 것을 반영 — ① **상단 탭 보드 sticky**(스크롤 중에도 4분류 전환 항상 닿게, stuck 시 그림자 강화·불투명 표면·연결 화살표 숨김, 탭 전환 시 패널 제목으로 자동 스크롤 `revealPanel`, `updateStuck`) ② **데스크톱 벤토 레이아웃**: 단초점·CL·Rx 특징 카드 760px+ 2열(`.card-body` + 장식용 `.card-visual` 인라인 SVG — 렌즈 초점·콘택트 렌즈·영수증), Rx 패널 960px+ 2열(특징 카드 | 퀵링크 2개 세로 채움) ③ **카드 마이크로 인터랙션**: 포인터 추적 스포트라이트(`--mx/--my`), 패널 진입 stagger(`riseIn`), 퀵링크 아이콘 hover, 활성 탭 아이콘 원형 디스크 ④ **모바일 헤더**: TAX FREE·언어 토글 한 줄 양끝 정렬, 헤더 여백 축소, `text-wrap: balance/pretty` ⑤ **TAX FREE 모달**: 결과 영역 `role="status" aria-live="polite"`·숫자 변경 팝(`is-bumped`)·tabular-nums, 입력 포커스 링 정리(box-shadow), 모바일 시트 상단 grab handle ⑥ **대비·다크 깊이**: 라이트 `--muted #626c7c→#5b6575`, 다크 `--muted #8f9bae→#96a2b4`·카드 상단 sheen(`--sheen`), `prefers-reduced-motion`에 `animation-delay: 0s` 추가. 고객용 문구(KO/EN/中文)·모든 URL·`target="_blank" rel="noopener noreferrer"`·TAX FREE 모달·QR·기존 5개 페이지 무수정, 외부 요청 0건 유지 · `sw.js` `kkabi-office-v109` → `v110`.
- **2026-12-22 `/hub/` 전체 문구를 고객용 프리미엄 쇼룸 톤으로 교체 (`sw.js` v109)**: 히어로 부제·누진(2카드)·단초점·CL·Rx 5개 카드의 패널 설명·배지·제목·설명·스펙 칩·CTA·새 창 안내문을 `KO / EN / 中文` 3개 언어로 새로 작성 — 개발·매장 용어(`매장에서 쓰는`·`69라인·99가격 행`·`IndexedDB`·`OCR`·`무손상`·`D.O.B`·`싱글 58`·`15,188건`·`외부 사이트`) 완전 제거, Rx는 `해외 보험 청구용 RX 영수증 발급`(칩 4개·`영수증 발급 열기`), 나머지 카드도 고객 눈높이 문구로 교체 · 카드별 `fx_badge`·`mark_badge`·`sv_badge`·`cl_badge`·`rx_badge`·`fx_cta`·`mark_cta`·`sv_cta`·`cl_cta`·`rx_cta` 키 신설, 미사용 `badge_*`/`cta_*` 키 정리 · URL(`../fx/`·`../mark/`·`option-pro/single-vision/`·`option-pro/contact/`·`option-pro/rx-receipt/`)·`target="_blank" rel="noopener noreferrer"`·TAX FREE 모달·QR·레이아웃·디자인·기존 5개 페이지 무수정 · `sw.js` `kkabi-office-v108` → `v109`.
- **2026-12-22 `/hub/` TAX FREE 모달에 매장 텍스프리 QR 추가 (`sw.js` v108)**: `hub/assets/tax-refund-qr.png`(1176×1176 PNG) 복사·`sw.js` `ASSETS` 등록, 모달에 3개 언어 라벨(`우리 매장 텍스프리 안내 QR` / `Store Tax-Free QR` / `本店退税指南二维码`)·흰색 카드(다크모드 유지)·새 탭 바로가기(`https://narcion-spec.github.io/option-pro/tax-refund/`) 추가 · `#panel-rx` 준비 중 카드 → 실제 `RX 영수증 발행` 라이브 사이트(`https://narcion-spec.github.io/option-pro/rx-receipt/`) 카드 교체 · `#panel-cl` `../contact/` → 까바 님 콘택트렌즈 사이트(`https://narcion-spec.github.io/option-pro/contact/`) 교체(새 탭·외부 사이트 배지, `contact/index.html` 무수정) · 데스크톱 3열(가이드|계산기|QR)·390px 세로 배치 · `sw.js` `kkabi-office-v107` → `v108` · 기존 5개 페이지 무수정.
- **2026-12-22 `/hub/` Rx = 영수증 발행 · TAX FREE 모달 · 누진 정식 카드 제거 (`sw.js` v107)**: Rx(ko `영수증 발행` · en `Receipt` · zh `开具收据`) 3개 언어 문구(탭 서브라벨·패널 제목·배지·설명) 수정 · 누진 패널 `../lens/`(정식) 카드 제거(2장) · Rx 빠른 링크 `../lens/` → `../fx/` · 헤더 `TAX FREE` 버튼+모달(3개 언어 기본 안내·즉시환급 구간표 예상 계산기, ESC·바깥 클릭·포커스 트랩) · `sw.js` `kkabi-office-v106` → `v107` · `/lens/` 등 기존 5개 페이지 무수정.

## 2026-12-22 (`/hub/` 안경원 통합 허브 4칸 런처 신설 · `sw.js` v106)

- **날짜**: 2026-12-22
- **작업 내용**: 사용자가 그린 손그림 구조(**상단 4칸 카드 `누진` · `단초점` · `CL` · `Rx` → 선택 시 아래 패널에 해당 사이트 정보·바로가기**)대로 `hub/index.html`(`/hub/`)을 신설했다. 새 주소로 신설하는 안(a)을 사용자가 선택.
  1. **레이아웃** — 헤더(아이콘+「안경원 통합 허브」+`KO / EN / 中文` 세그먼트 토글) · 상단 4칸 카드 보드(390px에서도 한 줄 4열, 라인 SVG 아이콘+짧은 라벨) · 활성 카드에 슬라이딩 인디케이터와 아래 패널로 이어지는 연결선·화살표 · 하단 사이트 정보 패널 · 맨 아래 `매장 업무용` `../dinner/` 작은 링크.
  2. **패널 내용** — **누진**: `누진렌즈 가이드 (베타)`→`../fx/` · `누진렌즈 가이드 (정식)`→`../lens/` · `누진 마크 검색기`→`../mark/`(15,188건·100개 제조사·공식 확인 2,310건). **단초점**: 까바 님 단초점 사이트 `https://narcion-spec.github.io/option-pro/single-vision/`(라이브 HTTP 200 확인, 새 탭 `target="_blank" rel="noopener noreferrer"`, 일반·변색·고난시·선글라스·편광 라인업·1.60/1.67/1.74 스펙·가격 비교표·텍스프리 안내). **CL**: `콘택트렌즈 가이드·가격표`→`../contact/`(6대 브랜드·매장 판매가·멀티포컬 피팅·공식 사진). **Rx**: 「준비 중」 안내 카드 + `../lens/`·`../mark/` 빠른 이동 링크.
  3. **디자인** — 노션 `UX/UI 창고` 레퍼런스(벤토 그리드·Linear/Apple 감성·다크 모드·마이크로 인터랙션)를 참고해 뉴트럴 글래스 팔레트 + 스틸 블루 포인트 악센트, 라이트/다크(`prefers-color-scheme`) 모두 섬세한 보더·그림자·글래스 레이어링. 카드 hover lift·press scale·CTA 화살표 이동. `prefers-reduced-motion` 존중.
  4. **다국어·접근성·보안** — `I18N`(ko/en/zh) 텍스트 전체 번역 + `localStorage` `hub_lang` 유지. `role="tablist"`/`role="tab"`/`aria-selected`/roving `tabindex`, 키보드 `ArrowLeft`/`ArrowRight`/`Home`/`End`, URL 해시 `#progressive`·`#single`·`#cl`·`#rx` 직진입·`hashchange`. 외부 요청 0건(시스템 폰트 스택·인라인 SVG), 모든 텍스트 12px 이상, 모든 클릭 타깃 44px 이상, 390/1440 가로 넘침 0px, 공급가·원가·계정·토큰·연락처 0건.
  5. **`sw.js`** — `CACHE` `kkabi-office-v105` → **v106**, `ASSETS`에 `./hub/`·`./hub/index.html` 추가, `fallbackFor()`에 `/hub/` 경로 추가.
  6. 기존 `/fx/`·`/lens/`·`/mark/`·`/contact/`·`/dinner/` 파일은 무수정.
- **변경 파일**: `hub/index.html`(신규), `sw.js`(v106), `AI/MAP.md`, `AI/CHANGELOG.md`, `AI/CURRENT_TASK.md`
- **변경 이유**: 사용자가 손그림으로 보여 준 `"이런식으로 페이지정리를 하고싶어"` 요청과 `"만들때 ux ui창고 이용해서 고급스럽게 만둘어봐"` 지시에 따라, 흩어진 렌즈 사이트 5곳을 4개 카테고리로 묶는 통합 허브를 `/hub/`에 신설.
- **테스트 결과**: 로컬 HTTP Playwright `work/hub-verify/verify_local.py` **532검사 · 실패 0** — 390×844·1440×900 × 라이트/다크 × KO/EN/中文: 콘솔·페이지 오류 0, 외부 요청 0, 가로 넘침 0, 12px 미만 텍스트 0, 44px 미만 터치 타깃 0, 4탭 한 줄·라벨 잘림 없음, 탭 4개 전환(aria-selected·단일 패널·해시·인디케이터·연결선 정렬·링크 주소), 해시 직진입 4종, 키보드 ArrowLeft/Right 순환, 언어 전환·유지, 금지어(공급가·도매가·원가·계정·토큰·연락처) 0. `option-pro/single-vision/` HTTP 200(725,256 bytes) 확인. 스크린샷 `work/hub-verify/shots/`. 병합(`26a7c32`, PR #57) 뒤 GitHub Pages 배포(run `50962765280` 성공) 및 **라이브 검증 264검사 · 실패 0** (`work/hub-verify/verify_live.py`, 390×844·1440×900 × 라이트/다크 × KO/EN/中文, 콘솔·페이지 오류 0·외부 요청 0·가로 넘침 0·해시·키보드·언어·오프라인 `/hub/` 폴백). 라이브 스크린샷 `downloads/hub-v106-live-390-progressive.png`·`hub-v106-live-390-single.png`·`hub-v106-live-390-cl.png`·`hub-v106-live-1440.png`.
- **주의사항**: `sw.js` **v106**(7경로 공용). `/hub/`는 `robots.txt` 차단 대상이 아니며, `../dinner/` 링크는 기존 `noindex`·robots 차단을 그대로 둔다. Rx 칸은 전용 페이지가 생기면 `#panel-rx`의 준비 중 카드를 교체하면 된다.

---

## 2026-12-22 (`/mark/` JIC VISION 2022 누락후보 신규 21행 — 확인 필요 · 15,188건 · `sw.js` v105)

- **날짜**: 2026-12-22
- **작업 내용**: 주민균 님 승인으로 `누진마크_누락후보_JIC_2026-12-21.xlsx`(시트 `누락후보_JIC`, 41행)를 기존 `mark/markings.js`와 전수 대조해 **미수록 21행**만 `OPTICIAN_MARKINGS` 말미에 추가했다. 출처는 **JIC VISION (2022-05-24, 3차 자료)** 로 제조사 공식 자료가 아니므로 21행 모두 **`카탈로그 확인 필요`**(`OPTICIAN_MARKINGS_OFFICIAL` 키 추가 0).
  1. **41행 재대조** — 1~20행(`다비치PB` 15 · `다비치PB단종` 5)은 PR #55 반영분 22행(`[다비치PB] CM 1`의 마킹 `M, H, S`를 3행으로 나눈 것 포함)과 완전 일치 → 중복 추가 0. 21~41행 21건은 기존 해외 11,069행·국내 3,883행 어디에도 같은 제품·각인이 없음을 확인.
  2. **신규 21행** — `팔콘` 4(`FC 9.0 Wide` `FW 4` · `Noble` `FN 4` · `Rex` `FR 4` · `Signature` `FS 4`) · `에실로디벨럭스` 4(`디벨럭스 BF` `DL/B` · `TF` `DL/T` · `OF` `DL/O` · `SF` `DL/S`) · `으뜸` 9(`리얼 핏` `R` · `탑` `TP` · `렉티오` `LC` · `컴포트 핏` `C` · `와이드` `V7` · `플러스` `F` · `프로` `DP` · `컨피던스` `C` · `와이드엣지` `W`) · `니덱` 2(`SF-얼티마` `UM` · `NF-젠` `ge`) · `토카이` 1(`BS-C` `**`) · `니콘단종제품` 1(`씨맥스 파워 AP` `CP`). 다비치PB 22행과 같은 형식: `b` 기본 브랜드 · `n` `[브랜드] 제품명`(단종·제품군 표시 포함 — `[니콘단종제품] 씨맥스 파워 AP`, `[에실로디벨럭스] 디벨럭스 BF` 등) · `ns:[마킹]` · `tx:""` · `tp:"progressive"` · 빈 값은 빈 문자열 · `s:"JIC VISION 2022"`.
  3. **마킹 원문 정리** — JIC 게시글의 해시태그는 각인이 아니므로 분리: 토카이 `** (#별#기타)` → `**` · 니콘 `CP(#기타)` → `CP`.
  4. **`mark/index.html`** — 정적 meta·부제·dataNote를 **15,188건 · 국내 4,098 + 해외 11,090 · 100개 제조사 · 공식 확인 2,310 / 카탈로그 확인 필요 12,878**으로 갱신. `sw.js` `kkabi-office-v104` → **v105**.
- **변경 파일**: `mark/markings.js`, `mark/index.html`, `sw.js`(v105), `AI/MARK_COLLECTION.md`, `AI/CHANGELOG.md`, `AI/CURRENT_TASK.md`, `AI/TECHNICAL.md`, `AI/MASTER.md`, `AI/MAP.md`
- **변경 이유**: 주민균 님이 `"ㅇㅇ"`로 승인한 JIC 누락후보 41행 중 미수록 21건을 `확인 필요`로 추가하는 핸드오프(공식 승격 금지, 출처 JIC VISION (2022-05-24, 3차 자료)).
- **테스트 결과**: `work/mark-jic-21/verify_jic21.py` **87검사 · 실패 0** — 데이터 불변식(국내 3,883·기존 해외 11,069행·OFFICIAL 1,974키 리터럴 바이트 동일, 신규 21행 = 엑셀 21~41행과 순서·값 일치, 전부 OFFICIAL 키 없음, 중복 0, 1~20행=기존 22행). Playwright Chromium 로컬 HTTP 390×844·1440×900 × KO/EN/中文: 콘솔·페이지 오류 0, 가로 넘침 0, 외부 요청 0, 부제 `15,188건 · 100개 제조사`, 검증 문구 `2,310 / 12,878`, 검색 `FW 4`·`FS 4`·`DL/B`·`DL/`(4)·`BS-C`(`**`)·`으뜸`(9)·`렉티오`·`와이드엣지`·`SF-얼티마`·`NF-젠`·`씨맥스 파워 AP`, 제조사 칩 `팔콘 4`·`에실로디벨럭스 4`·`으뜸 9`·`니덱 133`·`토카이·TOKAI 391`·`니콘·NIKON 658`, 제조사 필터 4/9건, 회귀 `다비치PB`(22)·`Varilux XR`·`MY17`·`FG`·`CCCO`. 스크린샷 `work/mark-jic-21/shots/`.
- **주의사항**: `sw.js` **v105**. 공식 확인 승격 0 — `OPTICIAN_MARKINGS_OFFICIAL` 1,974키 그대로. `[토카이] BS-C`의 `**`는 기호 각인으로 그대로 저장·검색된다. 토카이·니덱·니콘은 기존 국내·해외 짝 칩에 합쳐지고 새 제조사 칩은 팔콘·에실로디벨럭스·으뜸 3개다.

## 2026-12-21 4차 (`/mark/` 글로벌 ABDO 전사 마크·확인 필요 + 나라별 가격 패널 · 15,167건 · 공식 확인 2,310건 · `sw.js` v104)

- **날짜**: 2026-12-21
- **작업 내용**: `work/mark-global-research/` 조사 결과로 **ABDO 2020·2018 원본 대조 전사**(공식 확인 155행) · **기존 2차 DB 승격**(키 222 · 226행) · **확인 필요 108행** + **나라별 가격 모듈** `mark/price-global-2026.js`(1,886건)를 반영. PR #53(SEIKO JP 118 · CZV 48 · v103) 위에 증분이며 기존 데이터·국내 3,883 리터럴·기존 공식 키 1,599는 그대로 보존.
  1. **ABDO 2020 전사(신규 공식 확인 94행)** — **HOYA 62행**: LifeStyle 3i Outdoor/Urban/Indoor 59행(5굴절률×4누진대 `corr` 11~14) · Tact TrueForm 200/400 `T3`(1.60)·`T1`(1.50) · AddPower 60 TrueForm 1.50 `API`. **NIKON 32행**(1.53): `NT 0/NT 2/NT 4`·`nT 0/nT 2/nT 4`(p14 인쇄 공백), Digilife `nT0/nT2/nT4`, Home & Office Neo `NTM`, Online Wide/Relaxsee Neo/SeeMax Infinite `NT`, NL-SP Viewfit `nT`.
  2. **ABDO 2018 전사(신규 공식 확인 61행)** — **Signet Armorlite 43행**(Kodak Easy `KZ/KZ1/KZ6/KZ7/KZ4`, Kodak Precise/Concise Digital, Kodak SoftWear `s/s6/s7`, SA Signia Premium/Plus/Signia, Kodak Precise/Concise, SA Navigator `◁ 1/p/c/sl`; 기존 SA Xcel `CCCO` 행과 중복이라 제외) · **Younger Optics 18행**(Aspire `TG/TV/TM` 단종 주석 · Aspire 2 `DX/DH` · Aspire FFT 12 · Image 1.67 `HI` · Image Easy Lite `I` · Image Decentered Poly Polarised `D`).
  3. **재확인 4건** — ① HOYA LifeStyle 3i Indoor 1.50 13mm: ABDO p11 인쇄 `LI31U`(오타 추정) → 공식 제외, OptoGrid `LI31I`를 확인 필요로만. ② AddPower 60 TrueForm: 인쇄 `API`(숫자 1 아님·Temporal 없음), 기존 Clic-Optic `Lecture A` `AP1`은 일치 안 해 미승격. ③ CZV Ultra: ABDO 2020 Split는 `H50S…`(HDC 표와 동일)지만 main이 PR #53으로 이미 반영한 ABDO 2018 p.342는 `U50S…`(OptoGrid 동일) — 중복 등재하지 않고 main 48행 유지·차이 문서 기록. HDV `HV59` 2018 `20/30` vs 2020 `20/38`, 제목 없는 두 번째 표 `C/CP/CF/CM`도 기존 Easy와 같은 코드라 미추가. ④ NIKON 공용 코드 `N5 0` 등: ABDO 디자인 이름이 제품명에 들어가는 행만 승격(79키 전부 조건 충족, 다른 제품군 96행 제외). 추가로 HOYA Amplitude (glass) 1.52 전사 `A51`은 `AS1`(S/5) 오독이라 새 행 없이 기존 Grez `Amplitude` 1.52 `AS1` 승격으로 대체.
  4. **2차 DB 승격 222키(226행)** — 후보 221키(HOYA 143 · NIKON 79) + `Grez Optic|HOYA|Amplitude|AS1`. 모든 키 근거 `ABDO 2020 PDF`.
  5. **확인 필요 108행(OFFICIAL 키 없음)** — ZEISS KR 2026 37(`자이스`) · 안경매니져 e-PANOVIS 2026 45(`corr` 10/12/14) · 새 제조사 `다비치PB` JIC VISION 2022 22 · OptoGrid 4(HOYA `LI31I` + ZEISS `SPU53`/`SI353`/`DI353`). 아이옵트 게시판 미해결 질문 15건은 각인표가 아니라 미반영.
  6. **나라별 가격 모듈·패널** — `mark/price-global-2026.js`(`window.OPTICIAN_MARK_GLOBAL_PRICES`, 72KB, 압축 dictionary 13필드) 1,886건: JP 1,534 · KR 175 · IN 171 · UK 6, 가격 유형 13종·통화 4종·연도·단위를 섞지 않고 레코드별 보존. 근거 수준 `공식 확인(제조사 PDF)` 171(Carl Zeiss India 2025) / `확인 필요(판매점 게재)` 1,682·`(3차 정리)` 28·`(3차 블로그)` 5. `/mark/` 하단 `💱 나라별 누진렌즈 가격 (2025~2026)` 접이식 패널(시장 칩·가격 유형 select·검색·60건 더 보기)과 KO/EN/中文 i18n 키 3언어. 기존 `price`·`price26`·`hoya-2026-price.js`는 무변경.
  7. **`mark/index.html`** — 스크립트 한 줄·패널·CSS·`GP`/`renderGlobalPrices()` 추가, 정적 meta·부제·dataNote를 **15,167건 · 국내 4,098 + 해외 11,069 · 공식 자료 11종 · 공식 확인 2,310 / 카탈로그 확인 필요 12,857 · 제조사 97개**로 갱신. `sw.js` `kkabi-office-v103` → **v104**, ASSETS에 `./mark/price-global-2026.js`.
- **변경 파일**: `mark/markings.js`, `mark/price-global-2026.js`(신규), `mark/index.html`, `sw.js`(v104), `AI/MARK_COLLECTION.md`, `AI/CHANGELOG.md`, `AI/MASTER.md`, `AI/TECHNICAL.md`, `AI/MAP.md`, `AI/CURRENT_TASK.md`
- **변경 이유**: 주민균 님의 글로벌 누진마크·가격 추가 조사 산출물(`work/mark-global-research/`)을 `/mark/`에 PR로 반영하는 핸드오프 작업. Notion `[Muse]` 원칙(제품명·각인 원문 정확 일치만 `공식 확인`, 일본 가격표 약어 같은 주문 코드를 각인으로 오인 금지, `price_type`·통화·연도 분리).
- **테스트 결과**: `work/mark-global-verify/verify.py` **133검사 · 실패 0** — 데이터 불변식(국내 3,883 바이트 동일 · 기존 10,806행/1,599키 그대로 · 신규 263행 · 공식 키 +375 = 1,974 · 판매가 1,886 원본 전수 일치). Playwright Chromium 390×844·1440×900 × KO/EN/中文: 콘솔·페이지 오류 0, 가로 넘침 0, 외부 요청 0, 부제 `15,167건 · 97개 제조사`, 검증 문구 `2,310 / 12,857`, `ABDO 2020 PDF 250 · ABDO 2018 PDF 165 · SEIKO JP spec 118`, 검색 `LI17O·LI31I·LI31U·API·AP1·H50S·U50S·EN·KZ6·SPR50·EPC 40·CCCO·다비치PB·NT2`, 필터 2,310/12,857·CZV 48, 가격 패널 1,886·JP 1,534·KR 175·IN 171·UK 6·유형 필터·검색·더 보기·EN/中文 라벨, 회귀 `Varilux XR`·`MY17`·`FG`(SEIKO 위치 미기재). 스크린샷 `work/mark-global-verify/shots/`.
- **주의사항**: `sw.js` **v104**(6경로 공용). 같은 코드가 여러 굴절률 행을 공유하면 키 하나가 여러 행을 공식 확인으로 덮음(CZV Easy EN 4행 · Kodak Easy KZ 2행 · SA Signia Premium SAP6 2행). 나라별 가격은 `/mark/` 전용 별도 모듈이며 기존 국내 소비자가·2026 권장소비자가와 합산하지 않음. CZV Ultra의 ABDO 2020 Split판 `H50S`는 2018판 `U50S`와 충돌해 채택하지 않았고, `ABDO 2018 p.342` 기준 main 48행을 유지.

## 2026-12-21 3차 (`/mark/` 1단계 공식 근거 166행 — SEIKO JP 118 + CZV 48 · 14,904건 · 공식 확인 1,929건 · `sw.js` v103)

- **날짜**: 2026-12-21
- **작업 내용**: 주민균(`@joomingyun7`) 님이 `/mark/` 반영 선택 카드에서 고른 **1단계 공식 근거 166행**을 반영했다(2단계 `frame3000` 2012 차트와 3단계 해외 소비자가는 넣지 않음).
  1. **SEIKO JP spec 118행** — `work/mark-research-2026-12-21/seiko_jp_spec_marks_draft.json`을 `mark/markings.js` `OPTICIAN_MARKINGS`에 추가. 출처는 SEIKO Optical Products 「設計・スペック」 5개 페이지(`superior5g`·`synergy`·`integral`·`pursuit-xneoseries`·`visioneo`)의 **品質保証マーク** 표(91제품 · 고유 코드 37종, 신규 코드 34종 + 기존 `S·D·CX` 10행). 공식 표에 비측/이측 위치가 없어 `pu:true`로 넣고 카드는 도식 대신 **`제품마크 <코드> · 위치 미기재`** 로 표시했다(`markPositionUnlisted`). `シナジー 1.50`의 공식 표 굴절률 `1.60`은 **원문 그대로 보존**.
  2. **CZV 48행(신규 브랜드)** — `czv_abdo2018_draft.csv`를 같은 배열에 추가. 출처 **ABDO 2018 Hidden Markings p.342**(PDF 3쪽). 코드형 44행(고유 비측 코드 38종) + 기호형 4행(비측 로고 기호 → `ns:[]`, `tx:"20H/20P/20F/20M"`). 굴절률은 소수점 두 자리로 표기 통일.
  3. **공식 확인 키 157개 추가** — `OPTICIAN_MARKINGS_OFFICIAL`: SEIKO `SEIKO JP spec|SEIKO|<제품명>|<mark>` 118키(근거 `SEIKO JP spec (2026-12-21)`) · CZV `ABDO 2018|CZV|<제품군>|<비측>` 39키(근거 `ABDO 2018 p.342 (CZV)`). 행 기준 166행 모두 `공식 확인`. 총 키 1,442 → **1,599키**.
  4. **`mark/index.html`** — `makeItem`/`buildAll`에 `pu`→`posUnknown` 추가, `diagram()`·`card()` 복사 텍스트에서 `위치 미기재` 표시(3언어). `STATS.ev`에 `seikoJp`를 더하고 출처별 수치를 **근거 키 수가 아니라 검증된 행 수**로 세도록 변경(같은 키를 여러 굴절률 행이 공유하는 CZV 48행이 ABDO 2018 104건으로 정확히 표시됨; 기존 출처 수치는 그대로). `sourceStat` 3언어에 `SEIKO JP spec {seikoJp}` · `ABDO 2018 PDF {abdo18}(CZV p.342 포함)` 반영, `dataNote`의 `공식 PDF` → `공식 자료`(SEIKO JP spec은 웹 스펙 페이지). 정적 meta·부제·dataNote·`markings.js` 헤더 주석 갱신(14,904건 · 96개 제조사 · 공식 자료 11종 · 1,929 / 12,975).
  5. `sw.js` `kkabi-office-v102` → **v103**.
- **변경 파일**: `mark/markings.js`, `mark/index.html`, `sw.js`(v103), `AI/MARK_COLLECTION.md`, `AI/CHANGELOG.md`, `AI/CURRENT_TASK.md`, `AI/MAP.md`
- **변경 이유**: 주민균(`@joomingyun7`) 님이 `/mark/` 반영 선택 카드에서 **1단계 공식 근거 166행(SEIKO JP + CZV)부터 바로 PR 반영**을 선택. 근거: SEIKO JP 공식 스펙 페이지 5종 · ABDO 2018 Hidden Markings p.342.
- **테스트 결과**: Python `esprima` 구문 검사 통과(`mark/markings.js`·`sw.js`·`mark/index.html` 인라인 스크립트). 로컬 HTTP Playwright Chromium(`work/mark-pr55/verify.py`) **69/69 통과** — 데이터: 국내 3,883 불변 · 해외 10,640→**10,806행** · 공식 키 1,599 · SEIKO 118/CZV 48 · 행 서명 중복 0 · SEIKO 신규 코드 34종 · CZV 코드 38종 · 공급가/원가 0 · `シナジー 1.50` 굴절률 1.60 보존. 화면(390×844·1440×900 × KO/EN/中文): 부제 `14,904건 · 96개 제조사`, dataNote `4,098 + 10,806 = 14,904건 · 공식 자료 11종 · 1,929 / 12,975`, verifyStat 1,929/12,975, sourceStat `ABDO 2018 PDF 104(CZV p.342 포함)`·`SEIKO JP spec 118`, 가로 넘침 0, 콘솔·페이지 오류 0, 외부 요청 0. 검색 `FG` 첫 카드 スペリオール5G 1.60（オールラウンド） `제품마크 FG · 위치 미기재`(도식 없음)·SEIKO JP spec 배지, `VNA` ヴィジオ ネオ, `シナジー 1.50` 카드 제품명 1.50·굴절률 1.60, `CZV` 48건, `U50S` 카드, 제조사 칩 `CZV 48`·필터 48건(Easy EN/200 C, 기호형 —/20H, HDC Customised HC50/20/38 확인), `세이코 · SEIKO 689`. 스크린샷 `work/mark-pr55/shots/`. **라이브 검증**(`https://narcionv-dev.github.io/kkabi-office/mark/`, Playwright `--live`) **51/51 통과** — Pages 배포 `917170a`·`sw.js` v103 확인, 초기 수치·`FG`/`VNA`/`シナジー 1.50`/`CZV`/`U50S` 검색·`CZV 48` 칩 필터·`위치 미기재` 표시·390×844·1440×900 × KO/EN/中文 가로 넘침 0·콘솔·페이지 오류 0. 라이브 스크린샷 `downloads/mark-v103-live-*.png`.
- **주의사항**: `sw.js` **v103**(6경로 공용 캐시). `OPTICIAN_MARKINGS_OFFICIAL` 키는 `출처|제조사|제품명|비측각인` 4요소라 같은 제품·같은 비측 코드의 여러 굴절률 행이 키 하나를 공유한다(CZV 39키·48행). `pu:true`는 위치 미기재 표시용이며 검색·`markRaw`에는 `ns[0]`을 그대로 쓴다. 2단계 `frame3000` 2012 차트(335행·신규 브랜드 7곳)와 3단계 가격은 이번 PR에 넣지 않았다.

## 2026-12-21 2차 (2027년 1월 명동점 휴무표 일괄 반영 — `/dinner/` 1월 31일 추가 · `sw.js` v102)

- **날짜**: 2026-12-21
- **작업 내용**: 까바(`@kkaba1`) 비서가 전달한 **2027년 1월 명동점 휴무표**(원본 `downloads/2027-01-schedule-original.jpg`, 정리본 `schedules/2027-01-off-schedule.md`)를 `dinner/index.html` `DEFAULT_SCHEDULE`에 31일분(`2027-01-01`~`2027-01-31`) 추가하고 12월 데이터(31일)는 그대로 유지했다. ① **1/1(금·신정)부터 정상 계산** — 승연·가빈·현석·호년·동희·도용 휴무, 출근 15명, 메모 `신정`(명동점은 주말·공휴일 정상 영업). ② **경영자회의·COO 미출근 규칙** — `2027-01-12 (화)` `용준:COO`(휴무·출근 제외, 메모 `COO회의`), `2027-01-19 (화)` `현석:경영자회의`(출근 제외) + `민균:반차`(early → 조퇴·반차 1명으로 표시, 메모 `민균 반차 · 경영자회의`). ③ 메모 `2027-01-06 CLM대면`, `2027-01-21 봉사활동`. ④ `sw.js` `kkabi-office-v101` → `kkabi-office-v102`. ⑤ 같은 날 `명동점 근무표 · 스페인어` 미니앱에도 2027년 1월 근무표·월 전환·본인 휴무/반차·동료별 조회를 추가해 `mini-app update`로 배포(은지 휴무 파란 칸은 기기 캘린더가 `device_unavailable`이라 1월분 미반영).
- **변경 파일**: `dinner/index.html`, `sw.js`(v102), `AI/CHANGELOG.md`, `AI/MAP.md`
- **변경 이유**: 2026-12-13 사용자 지시(휴무표를 받으면 `schedules/`·아침 브리핑·근무표 미니앱·`/dinner/`를 한 번에 갱신)에 따라 까바(`@kkaba1`) 비서가 전달한 2027년 1월 휴무표를 반영.
- **테스트 결과**: esprima 구문 검사 통과 · `schedules/2027-01-off-schedule.md` 31일 전수 대조 불일치 0(휴무·반차·메모·특수 3일) · 로컬 HTTP Playwright(`work/dinner-2027-01/verify_local.py`, 390×844·1440×900) **31/31 통과** — 01-01 출근 15·휴무 6·`신정`, 01-04 출근 16, 01-06 `CLM대면`·민균 휴무, 01-12 `용준:COO` 미출근·`COO회의`, 01-19 `현석:경영자회의`·출근 16·`민균:반차` 태그·조퇴·반차 1명·한 번에 빼기/되돌리기, 01-21 `봉사활동`, 01-31 출근 15, 12-08/12-15/12-25/12-31 12월 데이터 유지, 가로 넘침 0·콘솔 오류 0. 라이브 `https://narcionv-dev.github.io/kkabi-office/dinner/` Playwright(`work/dinner-2027-01/verify_live.py`) **15/15 통과** — Pages 배포(`f16f52b`, `sw.js` v102) 후 1월 31일 전수 불일치 0(0101 출근 15·휴무 6·`신정`, 0106 `CLM대면`, 0112 `용준:COO`·`COO회의`, 0119 `현석:경영자회의`·`민균:반차`·출근 16, 0121 `봉사활동`, 0131 출근 15), 01-19 조퇴·반차 빼기/되돌리기 16→15→16, 12월 08·15·25·31 유지, 1440 01-19, 콘솔 오류 0. 라이브 스크린샷 `downloads/dinner-2027-01-live-*.png`.
- **주의사항**: `sw.js` **v102**(6경로 공용 캐시). 1월 표에는 규현 병가 표기가 없어(12/15~31 병가는 12월 한정) 1월은 표 그대로 현원 21명 기준으로 계산한다. 기기 `localStorage`의 `dinner_sched_v1` 수정값이 있으면 기본본보다 우선한다.

## 2026-12-21 (`/fx/` 에실로 Transitions 변색 프로모션 — GRADE 5~7 12월까지 +110,000원 · 1월부터 +200,000원, `sw.js` v101)

- **날짜**: 2026-12-21
- **작업 내용**: `/fx/` 렌즈 견적의 **에실로(Essilor) Transitions 변색 옵션**에 등급별 프로모션 추가금을 적용 — `GRADE5`·`GRADE6`·`GRADE7`은 2026-12-31(Asia/Seoul)까지 **+110,000원**, 2027-01-01부터는 기본가 **+200,000원**으로 자동 전환(`TRANSITIONS_PROMO`, `transitionsPromoOn()`, `transitionsPriceFor(grade)`). `GRADE4`는 기존 +200,000원 유지. ① 옵션 버튼 라벨이 선택 등급에 따라 `+110,000원`+`12월까지 · 1월부터 +200,000원` / `+200,000원`+`GRADE 5~7은 12월까지 +110,000원`으로 바뀌고(등급 미선택 시 프로모션가와 `GRADE 5~7 · 12월까지 (1월부터 +200,000원)` 안내), ② 가격표 아래 `.lens-promo`(`#lensPromo`) 배너 — 에실로 선택 시에만 `🎁 변색 프로모션 · GRADE 5~7 Transitions 12월까지 +110,000원 (1월부터 +200,000원)`, ③ 견적 박스 `#lensQuotePromo`와 내역 행 `Transitions (변색 · 12월까지)` 표시. 통화 선택(USD 등)·환율 환산과 KO/EN/中文 모두 연동. **호야(HOYA)는 변경 없음**(HOYA TRAN 표·UPGRADE TRANSITION +40,000원 유지 — 사용자 "아니야 호야는 돌려놔"), 한미·`/lens/`도 무수정. `sw.js` `kkabi-office-v100` → `kkabi-office-v101`.
- **변경 파일**: `fx/index.html`, `sw.js`(v101), `AI/CHANGELOG.md`, `AI/MAP.md`
- **변경 이유**: 주민균(`@joomingyun7`) 님 요청 "그 베타버전에서 에실로 호야의 grade5이상은 12월까지 변색은 110000원추가로 바꿔"·"1월부터 20만원이야" → 호야는 선택 번복("아니야 호야는 돌려놔")으로 에실로만 반영.
- **테스트 결과**: 로컬 HTTP Playwright(`work/fx-g5-verify/verify_local.py`) **51/51 통과** — 1.6 G5 400,000→510,000원·G6 500,000→610,000원·G7 700,000→810,000원, G4 280,000→480,000원(200,000 유지), Color +30,000 유지, HOYA 일반 430,000 / HOYA TRAN 520,000(+upgrade 560,000) / 한미 TRAN 370,000 불변, USD 환산·KO/EN/中文 번역, 390×844(KO/EN/中文) 가로 넘침 0·12px 미만 0·잘림 0·콘솔 오류 0, `Date.now`를 2027-01-02로 고정해 1월 자동 200,000원 전환·배너 숨김 확인. 스크린샷 `work/fx-g5-verify/shots/`.
- **주의사항**: `sw.js` **v101**. 프로모션 종료 시각은 `TRANSITIONS_PROMO.endsAt`(`2027-01-01T00:00:00+09:00`) 한 곳에서 관리 — 연장하려면 `endsAt`/`price`만 고치면 된다. `/lens/`(구 화면)는 이번 변경 대상이 아니다.

## 2026-12-20 (`/fx/`·`/lens/` 누진 렌즈 가격표 — `💲` 제거 · 한미 5열 모바일 여백 · 헤더 통화 선택(환율 키), `sw.js` v100)

- **날짜**: 2026-12-20
- **작업 내용**: ① 가격표 제목의 `💲`를 KO/EN/中文 모두 제거(`💱` 환율 계산기 탭·제목은 유지). ② 한미(GRADE3~7) 5열 표가 390px 카드 오른쪽에서 잘리던 문제 수정 — ≤520px `table-layout: fixed`·`border-spacing: 2px`·굴절률 열 36px·셀 `12px`/`letter-spacing -0.05em`, ≤380px `1px`/-0.08em·34px, ≤360px `min-width: 320px` 가로 스크롤. 390px에서 표가 카드 내용 폭(33~357px) 안에 정확히 들어가고 넘침 0px. ③ 가격표 헤더 줄(`누진 렌즈 가격표` — `[통화 선택]` — `초기화`)에 통화 `<select>`(`🇰🇷 KRW` 기본 + `🇺🇸 USD`·`🇯🇵 JPY`·`🇨🇳 CNY`·`🇪🇺 EUR`·`🇸🇬 SGD`·`🇹🇼 TWD`·`🇭🇰 HKD`, 44px·13px·우측 화살표) 추가 — 선택 즉시 가격표 셀·옵션(+변색/+컬러/+업그레이드)·견적 합계·내역·등급별 가격·하단 고정 견적 요약 바가 환율(`open.er-api.com`·저장 환율)로 환산 표시(USD/EUR/SGD 2자리, JPY/CNY/TWD/HKD 0자리). KRW 선택 시 원래 원화(`400,000`/`400,000원`)로 복귀, 내부 상태(`lensSel`·`LENS_PRICES`·`localStorage`·안경테 입력 원화)와 '환율 계산기에 적용' 전송 금액은 원화 유지. 환율 미로드/실패 시 안내 토스트·힌트 표시 후 KRW 유지(저장 환율이 있으면 그 기준 환산·'저장된 환율 기준' 표기). `/lens/` 환율 실패 상태(`rateSource="unavailable"`)와 `.type-tab` 44px 누락 보완. ④ `sw.js` `kkabi-office-v99` → `kkabi-office-v100`.
- **변경 파일**: `fx/index.html`, `lens/index.html`, `sw.js`(v100), `AI/CHANGELOG.md`
- **변경 이유**: 주민균(`@joomingyun7`) 님의 `/lens/` 모바일(390px) 스크린샷 피드백(제목 `💲` 제거·한미 5열 오른쪽 잘림 정리)과 "거기에 나라 환율키 달아서 바로바로 환율변하게 가능해?" 요청(제목과 초기화 사이 통화 선택 피커 배치).
- **테스트 결과**: Playwright(`work/lens-dollar-table/verify.py`·`verify2.py`·`verify3.py`·`audit_cur.py`) — 390×844·1440×900 × KO/EN/中文 × KRW+7개 외화: 가로 넘침 0px, 셀 텍스트 잘림 0, 12px 미만 글자 0, 44px 미만 터치 타깃 0, 콘솔 오류 0. KRW 복귀값·옵션·견적·내역·하단 요약 바 일치, 환율 미로드/저장 환율 경로 확인, '환율 계산기에 적용' 원화(310,000원) 전송 확인. 기존 `work/lens-ux-warehouse/verify.py` **206/206 PASS**. 스크린샷 `work/lens-dollar-table/shots/`.
- **주의사항**: `sw.js` **v100**. 통화 선택은 표시 전용 환산이며 계산·저장 기준은 원화. 선택값은 `localStorage.lens_cur`로 `/fx/`·`/lens/` 공유. JPY·CNY는 같은 `¥` 기호를 쓰므로 단위 안내와 견적 합계에 통화 코드를 병기.

## 2026-12-20 (`/fx/`·`/lens/` UX/UI 창고 개선 — 노안 가독성·44px 터치·전환 피드백·모달 잘림·`/lens/` 넘침, `sw.js` v99)

- **날짜**: 2026-12-20
- **작업 내용**:
  1. **노안 손님 가독성 (`Checklist Design` · `Impeccable`)** — `fx/index.html` 224곳 · `lens/index.html` 60곳의 `12px` 미만 `font-size`(9~11.5px)를 전부 최소 `12px`로 올리고, 주요 보조 문구(`.brand-sub`·`.quote-label`·`.quote-fx-label`·`.fx-note`·`.opt-sub`·`.fold-meta`·`.lens-table th`·`.rs-k`·`.rs-sub`·`.range-note`·`.range-tip`·`.grade-line .k`·`.score-label`·`.pros-title`·`.grade-tag`·`.zone-chip`·`.zone-legend`·`.zone-tip`·`.cmp-row.cmp-head`·`.cmp-adv`·`.catalog-option`·`.qbar-lab`·`.ltc-*`·`.ccp-*` 등)는 `12.5px`~`13px`로 상향. `clamp()` 최솟값·SVG `<text font-size>`·`em` 상대 크기(`.ccp-cap small`·`.dl-side-btn small`·`.dl-tag b`)도 `12px` 이상으로 정리. `.gz-label`·`.gz-side`는 `--gz-s`(0.84~1) 배율 뒤에도 `max(12px, …)`로 12px 보장. 흐린 회색 `--text-sub` 대비 상향 — 라이트 `#6b7280` → `#4b5563`(흰 바탕 4.83:1 → **7.56:1**), 다크 `#94a3b8` → `#a9b8cc`(카드 바탕 5.71:1 → **7.26:1**)와 `opacity: 0.78~0.82` 흐림 제거.
  2. **피츠의 법칙 · 44px 터치 타깃 (`Laws of UX` · `web-design-guidelines`)** — `×` 지우기(`.clear-btn` 26→44px 상자, 26px 원형은 `background-clip: content-box`로 유지), 언어 전환 `.lang-btn`, 상단 `.shortcut-btn`(단초점·마크검색), `.refresh-btn`, `.tab`(계산기 탭), `.clear-history`(초기화·전체 지우기), `.brand-tab`, `.type-tab`, `.price-cell`, `.gstep`(모바일 `gap:2px`로 7칸 44px 확보), `.gnav-btn`(이전/다음 등급), `.expand-btn`, `.scene-btn`, `.zone-chip`·`.zone-toggle`, `.compare-wrap summary`·`.cmp-row`, 모든 `<input type="range">`(24→44px), `.currency-select`·`.amount-input`·`.search-input`·`.extra-input`, `.chip-btn`·`.swap-btn`·`.fav-btn`, `.fee-toggle`, `.apply-link`, `.nfr-*`·`.ev-*`·`.try-*`·`.tpl-btn`·`.thk-*`·`.crv-auto`·`.asp-*`·`.ccp-sbtn`·`.myo-toggle`·`.dsn-pill`, `.dl-*`, `.ltc-input`·`.ltc-chip`·`.ltc-bar-row`·`.ltc-go`, `.apply-btn`·`.apply-grade-btn`, `.modal-close-btn`, `.beta-link`, 조건부 노출 버튼 `.rate-alert-retry`·`.fee-chip`·`.hist-item`·`.tzoom-pick`·`.tzoom-nav`·`.tzoom-dot` 등 40px 미만 터치 요소를 44px 이상으로 확장(레이아웃은 유지).
  3. **전환 피드백 (`Ripplix` · `Design Spells`)** — ① `이 등급(Grade X) 가격표에 적용` 클릭 시 `renderLens()` 뒤 선택된 `.price-cell.selected`에 `.cell-pulse`(가격표 셀 펄스)를 붙이고 그 셀이 보이도록 스크롤(기존 견적 박스 스크롤은 셀을 못 찾을 때 폴백). ② 견적 합계 `#lensTotal`과 하단 고정 견적 요약 바 `#quoteBarTotal`은 새 도우미 `paintQuoteNumber(el,total)`로 **금액이 실제로 바뀔 때만** `.num-flash`(0.55s 미세 확대+파란 배경 플래시)를 재생(`data-quote-val`로 이전 값 비교 — 스크롤·재렌더 시 깜빡임 없음). `prefers-reduced-motion: reduce`에서는 애니메이션 끔.
  4. **`/fx/` 좌·우 비교 모달 하단 잘림(P1-8) 수정** — ① 모바일(≤859px): `#dlComparePane`을 flex 열로 두고 `.try-note` 안내문을 `.dl-spec` 스펙표 **위**로(order 1/2) 옮겨 390×844에서 안내문이 스크롤 없이 화면 안에 들어오게 함(스펙표는 아래에서 스크롤). 간격·마진도 8px/0으로 압축. ② 데스크톱(≥860px): 좌측 조작부의 옵션·등급 3줄 스택(각 164px)을 2줄 wrap(각 ~75px)으로 바꾸고 행 간격 10→6px, 무대 `.dl-stage` 최대 폭을 `calc((94dvh − 410px) × 1.6)`로 맞춰 1440×900·1024×768에서 **모달 내부 스크롤 0**(안내문·스펙표까지 한 화면). 720~859 태블릿 세로는 무대 폭을 `calc((100dvh − 640px) × 1.6)`로 줄여 768×1024에서도 안내문이 화면 안. ③ 모달이 열리면(`body.modal-open`) 우하단 `.pen-fab`(메모) 버튼을 숨겨 모달 하단 버튼/내용을 가리지 않게 함 — 실사 시야 비교 크게 보기 모달(390×844)에서 G6·G7 등급 버튼이 메모 버튼에 가리던 문제 해소. ④ `fitViewerStage()` 1열 계산에 10px 안전 여유 추가(768×1024에서 6px 넘침 제거).
  5. **`/lens/` 전용 수정** — ① 모바일 390×844의 가로 45px 넘침(scrollWidth 435 > 390) 원인은 `.layout`의 `grid-template-columns: 1fr`(최소 트랙 = min-content)이 카드를 419px로 밀어낸 것 → `minmax(0,1fr)`(820px 이상 `minmax(0,1.05fr) minmax(0,0.95fr)`)와 `.layout > * { min-width: 0 }`로 수정, **scrollWidth 390 = clientWidth 390(넘침 0)**. ② KO 모드에 영어로 남아 있던 라벨을 한국어로 통일 — 등급 평점 `Distance/Intermediate/Near/Distortion Control` → `원거리/중간거리/근거리/왜곡 제어`, `Advantage` → `강점`, `Recommended Patient` → `추천 대상`, 비교표 헤더 `Advantage` → `강점`, 등급 카드의 `advantage`/`recommended` 값에 `advantageKo`/`recommendedKo`(fx와 동일 문구) 추가·`lensGradeText()`로 분기, `Option · Anti Blue-ray…` → `옵션 · 안티 블루라이트, Transitions, 편광, 선글라스 렌즈`(`data-i18n-html="catalogOption"`). EN 전환 시에만 영어 라벨 표시.
  6. **`sw.js` `kkabi-office-v98` → `kkabi-office-v99`** · `AI/CHANGELOG.md`·`AI/CURRENT_TASK.md` 갱신.
- **변경 파일**: `fx/index.html`, `lens/index.html`, `sw.js`(v99), `AI/CHANGELOG.md`, `AI/CURRENT_TASK.md`
- **변경 이유**: 주민균(`@joomingyun7`) 님 비서(까비)의 UX/UI 창고(Laws of UX · Checklist Design · Impeccable · Ripplix · web-design-guidelines) 원칙 기반 `/fx/`·`/lens/` 누진렌즈 페이지 개선 지시. 기존 기능·가격 데이터(`LENS_PRICES`·`LENS_CATALOG` 수치)·다국어·`BLUR_GAIN`/`CLEAR_SHRINK`/`VIS_GAIN`·`radial-gradient` 마스크 규칙은 무변경.
- **테스트 결과**: 로컬 http Playwright Chromium(`work/lens-ux-warehouse/verify.py`, `verify_extra.py`, `verify_flows.py`, `LD_LIBRARY_PATH=work/libs/usr/lib/x86_64-linux-gnu`) — **verify.py 206검사 · 실패 0**: 390×844·1440×900 × KO/EN/中文 × fx 5탭(fx·calc·lens·try·design)·lens 3탭, 모든 `<details>` 펼침, 콘솔·페이지 오류 0, 가로 넘침 0(lens 435→390), 12px 미만 텍스트 0, 44px 미만 터치 타깃 0, KO 라벨(`Distance` 등 부재·`강점/추천 대상/원거리` 표시)과 EN 라벨 복원, 셀 펄스·견적/요약 바 숫자 플래시(가격셀·옵션·안경테 변경), dlModal 390 `noteBottom 812.9 ≤ bodyBottom 832`·`noteTop < specTop`·1440 `scrollH 731 = clientH 731`·1024×768 `607=607`·768×1024 안내문 화면 안, viewerModal 390/768/1024/1440 하단 버튼 잘림 0. **verify_extra.py 216검사 · 실패 0**(라이트/다크 × KO/EN/中文 × 390/1440 × 숨김 카드·모든 details 펼침). **verify_flows.py 38검사 · 실패 0**(1.6 G5 400,000 → Transitions 600,000 → 안경테 650,000, HOYA/한미 전환 넘침 0, 초기화 0원·적용 비활성, EN/中文 전환 금액 유지, 계산기 7×8=56). 스크린샷 `work/lens-ux-warehouse/shots/`.
- **주의사항**: `sw.js` **v99**. 가격표 셀 펄스는 `gradeApplyBtn` 핸들러에서 선택 셀로 스크롤하도록 기존 "견적 박스로 스크롤"을 대체(셀 미발견 시 폴백). `paintQuoteNumber()`는 `el.dataset.quoteVal`(금액|언어)로 변경 여부를 판단하므로 같은 금액으로 재렌더될 때는 플래시가 재생되지 않음. `input[type=range]` 전역 `min-height:44px`와 `.clear-btn`의 44px 상자(`padding:9px` + `background-clip:content-box`)는 시각 크기를 유지한 히트영역 확장. 모바일(390×844) dlModal은 안내문까지 첫 화면에 보이고 스펙표는 아래에서 스크롤(전체 높이 986 > 768) — P1-8 지시("모바일은 안내문을 스펙표 위로") 그대로. 잔여 P1-9(이미지 지연 로딩·확대 허용)와 `/fx/` 해시 딥링크(P1-2)는 범위 밖(미변경).

## 2026-12-19 (`/contact/`·`/mark/` web-design-guidelines 성능·접근성·보안 개선, `sw.js` v97)

- **날짜**: 2026-12-19
- **작업 내용**:
  1. **`contact/index.html` — 검색 디바운스·스테퍼 부분 갱신·렌더 비용 절감** — `priceSearch` 입력에 140ms 디바운스(native `search` 이벤트는 즉시 반영). 스테퍼 `±` 변경은 `updateFitOnly()`로 결과 박스(`#res-rx`)·`#summaryOut`·`#mfGuide`와 `.prod-fit` 배지만 부분 갱신해 85개 카드(이미지 포함)를 통째로 재생성하지 않음. `.prod-item`·`.price-item`에 `content-visibility: auto; contain-intrinsic-size: auto 320px`.
  2. **자동번역 깨짐 방지 `translate="no"`** — `.prod-brand`·`.prod-name`·`.prod-spec`(CYL 포함)·`.pack-pcs/price/unit`·`.pi-name`·`.pi-price`·`.pi-unit`·`.res-main`·`#vdVal` 등 브랜드·제품명·단위 노드.
  3. **키보드·접근성·터치/포커스** — `.prod-item`·`.price-item` `role="button" tabindex="0"` + Enter/Space 선택, `.pack-row`는 `<button type="button">`로 분리(기존 클릭 동작·레이아웃 유지). 스테퍼 `<label for>`↔`<input id>` 연결, AXIS `inputMode="numeric"`, `#memoInput` `name="memo"`·`autocomplete="off"`·`<label class="sr-only">`. `outline: none` 3곳 제거 → `:focus-visible` 2px accent outline 통일, `button, a, [role="button"]` `touch-action: manipulation` + `:active` 터치 피드백. `.pill-bar`/`#viewTabs` 탭 버튼 `role="tab"`+`aria-selected`(`syncTabs()`), 기호 전용 버튼(`-`/`+`/`✕`)에 KO/EN `aria-label`.
  4. **기록 삭제 보호·XSS·토스트/다크모드** — 기록 `✕` 삭제 시 토스트 `되돌리기`(undo) 버튼으로 복원(4.5초), 히스토리 렌더 `summary`·`memo`·`time`에 `escHtml()` 적용(메모·로컬스토리지 주입 모두 무해화). `#toast`·`#res-rx` `role="status" aria-live="polite"`, 다크모드 `color-scheme: dark`, `.wrap` 좌우 `env(safe-area-inset-left/right)`.
  5. **PR #43 비차단 메모 확인** — `LINE_PHOTO_META["alcon:AIR OPTIX plus HydraGlyde Multifocal"].src` = `https://www.myalcon.com/professional/contact-lenses/monthly/air-optix-plus-hydroglyde-multifocal/` 재확인 결과 **HTTP 200 · canonical 일치 · 제목 `AIR OPTIX® plus HydraGlyde® Multifocal Contacts | Alcon Professional`** — 404가 재현되지 않아 공식 canonical URL을 그대로 유지.
  6. **`mark/index.html` — 디바운스·도형 패드 1패스·더 보기 append** — `#q` input에 140ms 디바운스(선언만 된 `timer` 활용, `search` 이벤트·`#qClear`·패드 클릭·초기화는 즉시 실행 및 타이머 해제). `renderPad()`가 기호 9종마다 `ALL` 14,738건을 9번 재순회하던 `shapeCount()`를 `shapeCounts()` 1패스 집계로 교체(결과 동일). `paint(false)`(더 보기)는 새 구간만 `insertAdjacentHTML('beforeend', ...)`로 append(앞 카드 노드 유지), `.item`에 `content-visibility: auto; contain-intrinsic-size: auto 340px`.
  7. **`mark/index.html` — translate·터치 타깃·포커스/다크/모션** — `.item-brand`·`.item-name`·`.item-idx`·`.dg-code`·`.chip-brand`에 `translate="no"`. `.lang-btn` 40px(최소 40×40), `.q-clear` 40px, `.chip` 44px. `#q:focus`의 `outline:none` 제거 → `#q:focus-visible` 2px accent outline + 전역 `button/a/summary/[role=button]` `:focus-visible`. `.toast` `bottom: calc(24px + env(safe-area-inset-bottom))`, 다크모드 `color-scheme: dark`, `@media (prefers-reduced-motion: reduce)`, `#resCount aria-live="polite"`, `data-i18n-aria` 4곳(`lang-switch`·`#camZoom`·`#q`·`#qClear`) KO/EN/中文 연동.
  8. **`sw.js` `kkabi-office-v96` → `kkabi-office-v97`** · `AI/CHANGELOG.md`·`AI/CURRENT_TASK.md` 갱신.
- **변경 파일**: `contact/index.html`, `mark/index.html`, `sw.js`(v97), `AI/CHANGELOG.md`, `AI/CURRENT_TASK.md`
- **변경 이유**: 주민균(`@joomingyun7`) 님 비서(까비)의 `web-design-guidelines` 기반 `/contact/`·`/mark/` 성능·접근성·보안 개선 요청 + PR #43 비차단 메모의 `alcon:AIR OPTIX plus HydraGlyde Multifocal` 출처 URL 확인.
- **테스트 결과**: 로컬 http Playwright(`work/contact-mark-guidelines/verify.py`) **503검사 · 실패 0** — 390×844·1440×900 × KO/EN 콘솔·페이지 오류 0, 외부 요청 0, 가로 넘침 0. CONTACT: 140ms 디바운스(30ms 미반영 → 140ms 후 114→28행), 스테퍼 `±` 부분 갱신(첫 카드·이미지 동일 노드, `#recGrid` childList 변이 0, `.prod-fit` OK 14→1), 카드/팩/가격표 Enter·Space, `role="tab"`+`aria-selected`, 라벨 연결·aria-label KO/EN, 히스토리 `escHtml`·삭제 undo, 다크 `color-scheme: dark`. MARK: 140ms 디바운스, 도형 패드 9종(‘/’ 제외 8종 클릭 결과 = 패드 숫자), 더 보기 24→48 append(앞 24노드 동일·추가 24·제거 0), translate=no, 터치 타깃(40/40/44px), `:focus-visible`, KO/EN/中文 aria-label, reduced-motion. 회귀: PR #43 검증 608검사 중 1건(`AIR OPTIX NIGHT & DAY` maxSph는 병합 보정 `ab3c50d`로 이미 +6, 구 스크립트 기대값 차이)·PR #44 검증 166검사 중 1건(`sw.js` v94 기대, v97 범프) 외 실패 0. 스크린샷 `work/contact-mark-guidelines/shots/`.
- **주의사항**: `sw.js` **v97**. `content-visibility: auto`로 화면 밖 카드는 렌더를 건너뛰므로(스크롤 시 표시) 오프스크린 카드의 `innerText`를 읽는 옛 테스트 스크립트는 `textContent` 또는 CSS `content-visibility: visible` 보정이 필요. 스테퍼 `±`는 배지만 부분 갱신하므로 도수에 따른 카드 재정렬은 하지 않음(입력값 변경·필터·탭 변경 시 전체 정렬 유지). `alcon:AIR OPTIX plus HydraGlyde Multifocal` 출처 URL은 유효(HTTP 200, canonical 일치)해 변경 없음.

---

## 2026-12-19 1차 (`/mark/` EPIC 현행 555건 반영 · OptoGrid 251건 재대조, `sw.js` v96 병합 범프 · PR #44)
- **날짜**: 2026-12-19 (자료 확인일 2026-12-18)
- **작업 내용**:
  1. **EPIC 현행판 재대조·반영** — Vision Council `EPIC_Progressive_Identifier_current.pdf`(190쪽, 2026-12-04 생성, 3,948,933B)를 좌표 기반 파서(`work/mark-pr44/parse_epic_current.py`·`parse_epic_index.py`·`build_epic_current.py`)로 읽음. **항목 번호 1~574 = 574개 항목**, 정규화한 고유 `(제조사, 제품명)` **555건**(검증표의 “제품 표제 571건”은 정규화 전 표제 수와 다름). 구판 `EPIC 2020` 465행과 대조: 457건은 현행판 값으로 대체(출처 `EPIC 2026` · 근거 `EPIC 2026 PDF`), 현행판에만 있는 **98건 추가**, 구판만의 8건 중 5건은 현행판 표기로 흡수(`GSRx epik Day`→`epik Day 13/15/17/19/21`, `epik Standard`→`epik Standard 14/17`, `epik Office HD`→`epik Office UltraHD, Book/Room/Desk`, Rodenstock Canada 접두 오염 2건→`ClassicLife Free XS. M or L`·`Progressiv ClassicLife XS`), 현행판에 없는 구판 **3건**(`Attitude III Fashion 15` · `Kodak Concise` · `KODAK DSII`)만 `EPIC 2020` 원문 그대로 유지.
     - 파서 정리: 색인 줄바꿈 제품명 이어붙임(`Camber Steady Plus Progressive | Distance Vision` 등 4건), 재질 반복 출력 1회만 남김(`Expert DNA™` 등 555행 반복 0), MFH 여러 값 `' / '` 유지(50행 — 예 `14 / 15 / 16 / 17 / 18`), MFH 소수 `16.5`·`13.5` 보존(구판 파서가 `5`로 잘못 읽던 것 정정), 설계 유형 `PAL Design on Front and Back side` 19건 신규 값, `Several`·빈 칸은 빈 값 그대로(추측 채움 0). **비측 각인(`ns`)은 PDF에서 그림(90×30 이미지)뿐이라 빈 값 유지** — 각인 코드 생성 0. `Fitting cross location`(574건)·단종 연도·`Filters`는 기존 스키마 필드가 없어 저장하지 않음.
     - 원문 PDF 파일은 저장소에 넣지 않음(사실 데이터만 기존 스키마로 병합).
  2. **OptoGrid 251건 재대조** — 검증표의 OptoGrid 251행(ZEISS 156·Nikon 70·AO 14·Pentax 11) 전수를 현재 데이터와 대조. **251행 모두가 기존 241개 각인 행에 이미 반영**되어 있음을 확인(ZEISS 151키 → ABDO 2020 공식 승격 151행의 `src`, 나머지 **90행 = `s:"OptoGrid"` 2차 DB**(공식 승격 0)). 251→241 접힘은 같은 각인·다른 누진대 10키 때문이었고, 그 10행의 `corr` 이 첫 값만 남아 있어 **`12 / 14`(Presio W 3 · Seemax 3) · `13 / 15`(Presio i 4)로 두 값 모두 기록**. 새 행·승격은 없음.
  3. **화면 숫자·i18n** — 총 14,645 → **14,738건**(국내 4,098 + 해외 10,640), 공식 확인 1,670 → **1,763건**(공식 PDF 10종), 확인 필요 12,975 그대로, 제조사 칩 96 → **95개**(구판 색인 파서가 만든 가짜 제조사 `XS Rodenstock Canada` 1종 소멸), 제조사 미상 7 → **8건**(AO Easy 항목 2 추가). `window.OPTICIAN_MARKINGS_OFFICIAL` 1,349 → **1,442키**(EPIC 2020 465키 제거 → EPIC 2026 555키 + EPIC 2020 잔존 3키). `STATS.ev`에 `epic20` 추가(EPIC 2026 555 · EPIC 2020 3), `sourceStat` KO/EN/中文에 `EPIC 2026 PDF {epic} · EPIC 2020 PDF(현행판 미수록) {epic20}`, 정적 HTML 숫자·meta·주석 갱신.
  4. **`sw.js` 미변경(v94)** — `feat/contact-fill-specs` PR과의 충돌을 피하려고 `sw.js`는 건드리지 않음. `mark/markings.js`는 프리캐시(cache-first)라 **병합·배포 시 `CACHE` v94 → v95 범프가 필요**(PR 본문에 명시).
- **변경 파일**: `mark/markings.js`, `mark/index.html`, `AI/CHANGELOG.md`, `AI/CURRENT_TASK.md`, `AI/MASTER.md`, `AI/TECHNICAL.md`, `AI/MARK_COLLECTION.md`
- **변경 이유**: Muse v3 패키지 `1-source-verification-2026-12-16.md`·`2-SUMMARY.md`의 미반영 후보 ① EPIC 현행 PDF 재대조 반영 · ② OptoGrid 251건 재대조.
- **테스트 결과**: 로컬 http Playwright Chromium(`work/mark-pr44/verify.py`, `LD_LIBRARY_PATH=/workspace/toolchain/browserlibs/usr/lib/x86_64-linux-gnu`) **166검사 · 실패 0** — 390×844·1440×900 × KO/EN/中文 콘솔·페이지 오류 0, 외부 요청 0, 가로 넘침 0, 카드 24건, 동적 숫자 14,738 · 95 · 1,763 · 12,975 · PDF 10종, EPIC 2026 검색(epik Day · Camber · Neurolens · DirecTek · Expert DNA · AO Easy · IOT Endless), 구판 잔존 3건 EPIC 2020 근거, OptoGrid 누진대 `12 / 14 mm`·`13 / 15 mm` 표시·미승격 유지, 굴절률·MFH·검증 필터, 도형 패드 8종(‘/’ 제외), 제조사 짝 3쌍, 복사·카메라·회귀 검색. 스크린샷 `work/mark-pr44-shots/`.
- **주의사항**: `sw.js` v94 그대로(병합 시 v95 범프 필요). `EPIC 2026` 행의 비측 각인(`ns`)은 원문이 그림뿐이라 빈 값 — 각인으로 검색되는 행은 아니며 제품명·제조사·재질·MFH 로 찾음. 다음 후보: 한미 C3 차트 OCR, prices.csv.
- **병합 보정(까비)**: PR #43 병합(`712fb56`, sw v95) 뒤 `main`을 병합하며 `sw.js` **v95 → v96** 범프, `AI/CURRENT_TASK.md` 충돌(PR #43·#44 섹션)은 양쪽 모두 유지해 해소. 독립 검수 83검사·실패 0(390/1440 × KO/EN/中文).

---

## 2026-12-19 8차 (`/contact/` 빈 데이터 47라인·개수·주기 채움 + Muse 피드백 3건, `sw.js` v95 · PR #43)
- **날짜**: 2026-12-19
- **작업 내용**:
  1. **규격 빈칸 47라인 → `LINES.spec` 43라인 신규 + 4라인 null 유지** — `콘택트렌즈_빈데이터_채움표_2026-12-18.xlsx` 시트1 기준. ACUVUE 9(NEW·YOUNG 디파인, 모이스트, 오아시스 2주, 비타, 모이스트/오아시스 2주/비타 토릭, 모이스트 멀티포컬) · 쿠퍼비전 5(바이오피니티, 에너지스, 프로클리어, 클래리티 난시, 프로클리어 멀티포컬) · 알콘 7(나이트앤데이, 에어옵틱스 하이드라, 프리시전7 근시·난시, T30 근시·난시·멀티포컬) · 바슈롬 14(바이오트루 근시·난시·멀티, 레이셀·레이셀 한달용, 내츄렐, 옵티마 3개월용, 소프렌·소프렌 난시, 울트라, 울트라 한달용 근시·난시·MF, 울트라 원데이 MF) · 인터로조 8(클라렌 O2O2·제즈블랙·랩소디·소울브라운·수지그레이·알리사 토릭·헤일로 토릭·O2O2 토릭). `minSph`·`maxSph`·`cyls`·`bc`·`dia`·`noteKo`·`noteEn` + 추적용 `src`·`srcType`(official/retail/mixed)·`checked`(2026-12-18). 다비치렌즈 4라인(Miracle / Lovely·Palette / Lovely Mix·Reve / Dewy·Rosy D / Dear Day)은 시트1도 SPH·BC·DIA 확인 못 함이라 `spec: null` 유지(플레이스홀더). 기존 다비치 20라인 스펙 유지 + 복합 라인 주기 비고 보완(New Miracle / Dolce Ring 돌체링 1MONTH 2P, Grace / Dear B 그레이스 확인 필요).
  2. **개수·주기 빈칸 채움** — 시트2 `개수·주기만 빈칸` 46건. `pcs` 17건(ITEMS 17행 + `LINES.packs[].pcs` 16라인 및 `davich:Aqua Toric` 2P 팩): 바이오피니티 에너지스·XR 6, 알콘 나이트앤데이·하이드라·하이드라 MF·T30 MF 6, 프리시전7 근시·난시 12(공식 12P/27P 중 대표), 바이오트루 멀티·울트라 원데이 MF 30, 소프렌 난시·울트라 한달용 근시·난시·MF 6, 아쿠아 근시 2, 포레아 픽싱 원데이 10, 아쿠아 난시 2P 팩 2. `cyc` 29라인(ITEMS 37행): 바슈롬 내츄렐·울트라 1DAY, 인터로조 8라인 1DAY, 다비치렌즈 19라인(1DAY 9·3DAY 9·1MONTH 1). `STR.cyc`에 `3DAY`(3일용/3-DAY) 라벨 추가. `davich:Selene`은 시트2 `1MONTH`(glowpick 참고) 대신 공식 davichmarket 상세·기존 spec 노트와 같은 `3DAY`로 반영.
  3. **`LINE_PHOTO_META` 신설(81장)** — Muse 피드백 1: 라인 id → `file`·`src`(사진 출처 URL)·`checked`(확인일 2026-12-18)·`kind`(official 64·retail 5·pptx 12). `LINE_PHOTO` 81개 키와 1:1. 공식 제품 페이지 우선, 공식 페이지 없는 5컷은 판매처, PPTX 추출 12컷은 `downloads/09_Contact_Lens_unlocked.pptx`.
  4. **Muse 피드백 2 — 플레이스홀더 유지**: 패키지 컷 없는 4라인은 `사진 없음`/`No photo` 빈 썸네일 유지(81장·가격표 110/114행).
  5. **Muse 피드백 3 — 멀티포컬 출처·상담 연결**: `MF_GUIDE` 4개 제조사에 공개 피팅 가이드 `source`(URL·명칭) 추가 → 추천 카드 하단에 `출처: ...` 링크(새 탭·`rel=noopener`), 가이드 하단 `mfConsult` KO/EN (`최종 처방·피팅은 매장 상담으로 연결됩니다 — 이 추천은 초기 선택을 위한 참고용입니다.` / `Final prescription and fitting are confirmed through in-store consultation — this recommendation is for initial selection only.`).
  6. **`sw.js` v94 → v95** · `AI/CURRENT_TASK.md`·`AI/CHANGELOG.md`·`AI/TECHNICAL.md`·`AI/MASTER.md` 갱신.
- **변경 파일**: `contact/index.html`, `sw.js`(v95), `AI/CURRENT_TASK.md`, `AI/CHANGELOG.md`, `AI/TECHNICAL.md`, `AI/MASTER.md`
- **변경 이유**: 주민균 님 댓글("비어있는 데이터(예로 갯수,사이즈)등을 추가적으로 찾아서 집어넣은 자료 만들기") + `[Muse]` 피드백 3건(사진 출처 URL·확인일 기록, 무사진 라인 빈 썸네일 유지, 멀티포컬 제조사 피팅 가이드 출처·최종 처방 상담 연결).
- **테스트 결과**: 로컬 http Playwright(`work/contact-verify/verify_pr43.py`) **608검사 · 실패 0** — 정적: LINES 85/ITEMS 114/LINE_PHOTO 81/LINE_PHOTO_META 81(키·파일·확인일·kind 일치), spec null 4라인 정확, 43라인 기대값(minSph·maxSph·bc·dia·cyls) 일치, pcs 17건·cyc 29라인/37행, `3DAY` 라벨, 출처 URL 4개·`mfConsult` 문구, sw v95·프리캐시 81컷. 동적 390×844·1440×900 × KO/EN: 콘솔·페이지 오류 0, 외부 요청 0, 가로 넘침 0, 구면 54(사진 50·플레이스홀더 4)·토릭 20(20)·멀티포컬 11(11), 가격표 114행(사진 110·플레이스홀더 4), 81장 `naturalWidth>0`·`.imgfail` 0, 새 스펙 문구·가격표 팩 라벨(6p·12p·2p·10p·30p)·1알 단가, 빠른 필터 1DAY 수, 멀티포컬 출처 4줄·상담 안내 KO/EN, SW `kkabi-office-v95` 172항목 프리캐시. 스크린샷 `work/contact-verify/shots-pr43/`.
- **주의사항**: `sw.js` **v95**. `alcon:PRECISION7` 근시·난시는 공식 팩 `12, 27` 중 대표 `12P`로 데이터에 넣고 노트에 `12P/27P 공식`을 표기(1알 단가는 12P 기준). `davich:Selene` 시트2 cyc `1MONTH`(glowpick 참고)는 공식 davichmarket 상세·기존 노트의 `3DAY`와 상충해 공식 기준 `3DAY`로 반영. `cooper:Proclear Multifocal` 시트1 ADD 표기(`-1.50D (최대 +2.50)`)는 공식 피팅 가이드(최대 +2.50·단일 파워 프로파일·근거리 부스트) 기준으로 노트에 반영. 사진 출처 URL은 공식 제품 페이지 64컷, 공식 페이지가 없는 판매처 5컷, PPTX 12컷은 내부 파일 경로로 기록 — 더 정확한 원본 이미지 CDN URL이 확인되면 `LINE_PHOTO_META.src`만 갱신하면 됨. `LINES`/`ITEMS`/`LINE_PHOTO` id·파일명은 불변.
- **검수 보정(까비)**: `alcon:AIR OPTIX NIGHT & DAY` `spec.maxSph` 8 → **6** 정정 — 채움표 시트1·Alcon 공식 페이지("+6.00D to −8.00D (0.25D steps), −8.50D to −10.00D (0.50D steps), Plano") 기준. 독립 검수 104검사·실패 0.

---

## 2026-12-18 7차 (`/contact/` 다비치마켓 박스·사이즈 재확인 + 매핑 2건 교정, `sw.js` v94 · PR #42)
- **날짜**: 2026-12-18
- **작업 내용**:
  1. **다비치마켓 재조사** — `davichmarket.com` DAVICH LENS 브랜드관 117개 제품 전수(브랜드 12, 카테고리 3 콘택트렌즈 351개 중) + 검색어 변형(미라클·러블리·레브·듀우이·듀이·로시디·디어데이·팔레트·뜨레뷰·영문) 확인. **미확보 3라인(`davich:Miracle / Lovely` · `davich:Reve / Dewy` · `davich:Rosy D / Dear Day`)과 `davich:Palette / Lovely Mix`는 현재 공식 판매 페이지·패키지 사진이 없음** → 플레이스홀더 유지.
  2. **`davich:Aqua Spherical` 매핑 교정** — 기존 `davich-aqua-spherical.webp`는 아쿠아 클리어 난시 30P(astigmatism 3DAY 30PCS)와 동일 파일이었음. 공식 상품 `아쿠아 투명렌즈 근시 (2P)`(`G2303241630_9861`, 1MONTH 2개입 15,000원) 상세페이지의 `AQUA 1MONTH·2PCS` 박스(B.C 8.7mm · DIA 14.2mm)를 800×800 WebP로 만들어 **`davich-aqua-spherical-2p.webp`** 로 교체. 기존 `davich-aqua-spherical.webp` 삭제.
  3. **`davich:Palette / Lovely Mix` 매핑 제거** — 기존 `davich-palette-lovelymix.webp`는 러블리믹스 클리어(30P)와 동일 파일(투명 3일용)이었고, 이 라인은 가격표상 뜨레뷰 3일 컬러 20P(26,000원)라 잘못된 매핑. 공식 판매처에 해당 컬러 제품·사진이 없어 매핑·파일 삭제(플레이스홀더). `davich:Doublelic Mix`의 `davich-lovelymix.webp`(러블리믹스 클리어 30P)는 유지.
  4. **다비치렌즈 20라인 사이즈 스펙 추가** — `davichmarket.com` 제품 상세 속성(착용주기·개수·G.DIA·DIA·도수범위·BC·소재·수분함유량)을 `LINES.spec`에 반영: Air Routine·Air Routine Toric·Aqua·Aqua Spherical·Aqua Toric·Balancy·Belle / Like You·Cloud·Diary·Doublelic Mix·Forea Fixing 1-Day·Grace / Dear B·Merci / Scotch·Mute / New Rich·New Miracle / Dolce Ring·New Starry / Aurora·Pure Ring / Objet·Routine·Selene·Wooju. G.DIA·함수율은 `noteKo`/`noteEn`에 표기. `Miracle / Lovely`·`Palette / Lovely Mix`·`Reve / Dewy`·`Rosy D / Dear Day` 4라인은 공식 페이지가 없어 `spec: null` 유지.
  5. **`sw.js` v93 → v94** — `ASSETS`에서 `davich-aqua-spherical.webp`·`davich-palette-lovelymix.webp` 제거, `davich-aqua-spherical-2p.webp` 추가(81장). `AI/CURRENT_TASK.md`·`AI/CHANGELOG.md`·`AI/TECHNICAL.md`·`AI/MASTER.md` 갱신.
- **변경 파일**: `contact/index.html`, `sw.js`(v94), `contact/assets/davich-aqua-spherical-2p.webp`(신규), `contact/assets/davich-aqua-spherical.webp`·`davich-palette-lovelymix.webp`(삭제), `AI/CURRENT_TASK.md`, `AI/CHANGELOG.md`, `AI/TECHNICAL.md`, `AI/MASTER.md`
- **변경 이유**: PR #41에서 남긴 기존 매핑 의심 2건·미확보 3라인·다비치 라인 사이즈(BC·DIA·G.DIA·함수율)를 `davichmarket.com`에서 재확인해 `/contact/`의 사진·스펙을 바로잡기 위함.
- **테스트 결과**: 로컬 http Playwright(`work/contact-verify/verify_davich_recheck.py`) **301검사 · 실패 0** — 390×844·1440×900 × KO/EN 콘솔·페이지 오류 0, 외부 요청 0, 가로 넘침 0, 구면 카드 54(사진 50·플레이스홀더 4)·토릭 20(20·0)·멀티포컬 11(11·0), 가격표 114행(사진 110·플레이스홀더 4), 81장 전부 `naturalWidth>0`·깨진 이미지 0, 다비치 브랜드 22구면·2토릭 카드 스펙 문구(Aqua Spherical `SPH -8.00~-0.50 · BC 8.7 · DIA 14.2`·`1MONTH 2P`, Aqua Toric `CYL -0.75 / -1.25 / -1.75 / -2.25`·`BC 8.7 / 8.6 · DIA 14.2 / 14.0` 등) 확인, 4개 라인 `사진 없음`/`No photo` 표시. 스크린샷 `work/contact-verify/shots-davich/`.
- **주의사항**: `sw.js` **v94**, 사진 **81/85 라인(가격표 110/114행)**. `LINES.cyc`(사이클 칩 분류)는 기존 값 유지(사이클·팩 정보는 spec 노트에 표기). `davich:Palette / Lovely Mix`는 후속으로 공식 사진이 확보되면 `LINE_PHOTO` 한 줄만 추가하면 됨. 검증용 원자료는 `work/davich-recheck/`(상세 HTML·스펙 JSON·박스 원본).

---

## 2026-12-18 6차 (`/contact/` 무사진 22라인 공식 사진 보강, `sw.js` v93 · PR #41)
- **날짜**: 2026-12-18
- **작업 내용**:
  1. **무사진 22라인 중 19라인 공식 패키지 사진 확보·반영** — `contact/index.html` `LINE_PHOTO` 63 → **82개**(82/85 라인, 가격표 111/114행). `contact/assets/`에 800×800 WebP(품질 80) 19장 추가.
     - **바슈롬 5** — 공식 `bauschlomb.co.kr` 제품 페이지: 레이셀 데일리(`bl:LACELLE` ← `lacelle-daily.webp`) · 레이셀 먼슬리(`bl:LACELLE Monthly` ← `lacelle-monthly.webp`) · 옵티마FW(`bl:Optima 3-Month` ← `optima-fw.webp`) · 울트라 원데이 멀티포컬(`bl:ULTRA 1-Day Multifocal` ← `ultra-1day-multifocal.webp`) · 울트라 멀티포컬(`bl:ULTRA Monthly Multifocal` ← `ultra-monthly-multifocal.webp`).
     - **인터로조 7** — 공식 `clalen.com` 제품 이미지: 클라렌 O2O2(`interojo:Clalen O2O2` ← `clalen-o2o2.webp`) · 제즈블랙(`interojo:Jazz Black` ← `clalen-jazz-black.webp`) · 랩소디(`interojo:Rhapsody` ← `clalen-rhapsody.webp`) · 소울브라운(`interojo:Soul Brown` ← `clalen-soul-brown.webp`) · 수지그레이(`interojo:Suzy Gray` ← `clalen-suzy-gray.webp`) · 클라렌 헤일로 토릭(헤일로 브라운 대표, `interojo:Clalen Halo Toric` ← `clalen-halo-toric.webp`) · 클라렌 O2O2 토릭(`interojo:Clalen O2O2 Toric` ← `clalen-o2o2-toric.webp`).
     - **다비치렌즈 7** — 공식 판매처 `davichmarket.com` 제품 상세 이미지: 아쿠아(`davich:Aqua` ← `davich-aqua.webp`) · 아쿠아 난시(`davich:Aqua Toric` ← `davich-aqua-toric.webp`) · 데이어리(초코 대표, `davich:Diary` ← `davich-diary.webp`) · 더블릭 믹스→러블리믹스(`davich:Doublelic Mix` ← `davich-lovelymix.webp`) · 그레이스 / 디어비(디어비 브라운 대표, `davich:Grace / Dear B` ← `davich-dearb.webp`) · 뉴스타리 / 오로라(뉴스타리 나이트 블랙 대표, `davich:New Starry / Aurora` ← `davich-new-starry.webp`) · 루틴(아쿠아루틴, `davich:Routine` ← `davich-routine.webp`).
  2. **미확보 3라인(플레이스홀더 유지)** — `davich:Miracle / Lovely` · `davich:Reve / Dewy` · `davich:Rosy D / Dear Day`: 공식 사이트(clalen.com·bauschlomb.co.kr/davich.com·davichmarket.com)에서 현재 판매 중인 제품 페이지·패키지 사진을 찾지 못함 → 다른 제품 사진으로 대체하지 않고 기존 `사진 없음`/`No photo` 플레이스홀더 유지.
  3. **`sw.js` v92 → v93** — `ASSETS` 프리캐시에 신규 19장 추가. `AI/CURRENT_TASK.md`·`AI/CHANGELOG.md`·`AI/TECHNICAL.md`·`AI/MASTER.md` 갱신.
- **변경 파일**: `contact/index.html`, `sw.js`(v93), `contact/assets/*.webp` 19장(신규), `AI/CURRENT_TASK.md`, `AI/CHANGELOG.md`, `AI/TECHNICAL.md`, `AI/MASTER.md`
- **변경 이유**: `/contact/`에서 사진이 비어 있던 22개 라인(26행)에 제조사 공식 제품 패키지 사진을 반영(까비·주민균 님 확정 기준: 인터로조 `clalen.com`/`app.clalen.com`, 다비치렌즈 `davichmarket.com`/`davich.com`, 바슈롬 `bauschlomb.co.kr`/`bausch.kr`).
- **테스트 결과**: 로컬 http Playwright(`work/contact-verify/verify_official_photos.py`) **183검사 · 실패 0** — 390×844·1440×900 × KO/EN 콘솔·페이지 오류 0, 외부 요청 0, 가로 넘침 0, 추천 카드 구면 54(사진 51·플레이스홀더 3)·토릭 20(20·0)·멀티포컬 11(11·0), 가격표 114행(사진 111·플레이스홀더 3), 82장 전부 `naturalWidth>0`·깨진 이미지 0, 3개 미확보 라인 플레이스홀더 표시, 브랜드 탭 3사 로드 정상. 스크린샷 `work/contact-verify/shots-official/`.
- **주의사항**: `sw.js` **v93**. 기존 63장의 `LINE_PHOTO` 키·파일명은 그대로 유지. 참고(기존 매핑): PR #39에서 들어간 `davich:Aqua Spherical`(`davich-aqua-spherical.webp`)은 실제로는 아쿠아 클리어 난시 30P(astigmatism) 패키지이고, `davich:Palette / Lovely Mix`(`davich-palette-lovelymix.webp`)는 실제로는 러블리믹스 클리어 30P 패키지다 — 이번 PR에서는 기존 라인을 건드리지 않고 새로 확보한 사진만 추가했으므로 후속 검토 필요.

---

## 2026-12-18 5차 (`/contact/` 매장 가격표 기준 제품명·가격 전수 대조 + PR #39 P1 수정, `sw.js` v92 · PR #40)
- **날짜**: 2026-12-18
- **작업 내용**:
  1. **매장 가격표 전수 대조(114행)** — 사용자 제공 실제 매장 콘택트렌즈 가격표 사진(`work/contact-sheet-upright.jpg`)의 아큐브 24 · 쿠퍼비전 16 · 알콘 17 · 바슈롬 18 · 인터로조 10 · 다비치 PB 29행을 `LINES`(85)·`ITEMS`(114)와 1:1 대조.
  2. **제품명 매장 표기 정렬(85라인·114행)** — `LINES.ko`·`ITEMS.ko`를 가격표 제품명 기준으로 변경(브랜드 접두 유지, 팩 수량은 `30p`/`6p`/`2팩` 자동 표시). 예: `아큐브 NEW 디파인`·`아큐브 YOUNG 디파인`·`아큐브 오아시스 원데이`·`원데이 MAX`·`MAX 멀티 난시`·`모이스트 난시용`·`비타 근시`, `쿠퍼비전 클래리티`·`마이데이 근시`, `알콘 나이트앤데이`·`에어옵틱스 하이드라`·`에어옵틱스하이드라MF`·`데일리스 토탈원 멀티`·`T30 근시용(한달)`·`T30 난시용(한달)`·`T30 멀티포컬`·`프리시전7 근시(일주일)`·`프리시전원 근시`, `바슈롬 바이오트루 근시`·`레이셀`·`내츄렐`·`울트라 원데이 MF`·`한달용 MF`, `인터로조 제즈블랙`·`클라렌 헤일로 토릭`·`클라렌 알리사 토릭`, `다비치렌즈 에어루틴`·`아쿠아 근시`·`벨르 / 라이크유`·`데이어리`·`러블리믹스`·`포레아 픽싱 원데이`·`뮤트 / 뉴리시`·`로시디 / 디어데이` 등.
  3. **가격 정정** — `바슈롬 소프렌 30P` 43,000 → 37,000원(가격표 `소프렌 30P 37,000`). 나머지 113행 가격·팩 수량은 가격표와 일치.
  4. **검색 별칭 `LINE_ALIAS`(85라인)** — 이전 표기(`1-Day`·`구면`·`할로`·`알리시아`·`재즈 블랙`·`뉴리치`·`다이어리`·`더블릭 믹스`·`라셀`·`네추렐`·`벨`)와 다비치 PB 시리즈명(`원더투명`·`뜨레뷰 3일 투명`·`뜨레뷰 1일 컬러`·`뜨레뷰 3일 컬러`·`3주투명`·`1달투명`·`3주컬러`)을 가격표 검색 haystack에 추가.
  5. **PR #39 비차단 P1** — `.pill-bar` 클릭 핸들러에 `if (state.view === "pricelist") { renderPriceList(); applySelectionClasses(); }` 추가 → 전체 가격표 탭에서 모드 pill 클릭 시 목록 즉시 갱신.
  6. **`[hidden]` CSS 보정** — `.rec-grid{display:grid}`·`.price-list{display:flex}`·`.price-controls{display:flex}`가 `hidden` 속성을 덮어쓰던 문제를 `[hidden]{display:none !important}`로 수정(가격표 탭에서 추천 카드가 위에 남거나 추천 탭에서 가격표 검색이 보이던 것).
  7. **`sw.js` v91 → v92** · `AI/CURRENT_TASK.md`·`AI/CHANGELOG.md`·`AI/TECHNICAL.md` 갱신.
- **변경 파일**: `contact/index.html`, `sw.js`(v92), `AI/CURRENT_TASK.md`, `AI/CHANGELOG.md`, `AI/TECHNICAL.md`
- **변경 이유**: 사용자 지시 `아거보고 이름 맞춰서 개선해`(매장 가격표 사진 기준 제품명·가격 대조) + PR #39 검수 비차단 P1.
- **테스트 결과**: 로컬 http Playwright(`work/contact-verify/verify_store_names.py`) **227검사 · 실패 0** — 390×844·1440×900 × KO/EN 콘솔·페이지 오류 0, 외부 요청 0, 가로 넘침 0, 가격표 114행 이름·가격 114/114 일치, pill-bar 3모드 가격표 갱신, 검색 별칭 13종, 소프렌 30p ₩37,000 선택·복사, 사진 63매핑(가격표 88행 로드 실패 0), 추천/가격표 뷰 숨김 전환, EN·심플 모드·멀티포컬 가이드. 스크린샷 `work/contact-verify/shots-store/`.
- **주의사항**: `sw.js` **v92**. `LINES`·`ITEMS`의 `id`·`en`·`LINE_PHOTO` 키는 그대로 유지. 가격표 사진에서 바슈롬 소프렌 90P·소프렌 난시 두 줄은 반사로 이름 앞부분이 가려져 `…한 90P 110,000`·`…난시 49,000`만 판독돼 기존 라인과 가격·수량 일치로 매칭함.

---

## 2026-12-18 4차 (`/contact/` UX 개선 + 멀티포컬 처방량 추천 PR, `sw.js` v91)
- **날짜**: 2026-12-18
- **작업 내용**:
  1. **무사진 카드 빈 썸네일 정렬** — 사진 없는 22라인(구면 17·토릭 3·멀티포컬 2)과 가격표 26행에 사진 카드와 같은 16:9 `.prod-photo` / 58×46 `.pi-thumb` 플레이스홀더(렌즈 SVG + `사진 없음`/`No photo`)를 그려 제목·가격·정보 높이와 정렬을 통일. 이미지 `onerror` 시에도 박스를 지우지 않고 플레이스홀더로 대체.
  2. **고객 보여주기용 심플·전체화면 모드** — 헤더 `🖥️ 고객 보여주기` 토글(`body.simple` + Fullscreen API, Esc/재클릭 해제). 내비·부제·초기화·VD/스텝 설정·도수 입력 스테퍼·메모/기록 카드·각주·적합 배지/규격/비고·가격표 검색/유형 탭·멀티포컬 가이드·정밀보정 부가문구를 숨기고 추천 도수·사진·제품명·가격·1알 단가만 크게 표시(규제 안내는 유지).
  3. **빠른 필터** — `전체/1일/2주·1주/한달` 사이클 칩 + `구면/난시/멀티포컬` 유형 칩. 추천 상품·전체 가격표 양쪽에 적용되고 기존 모드 탭·유형 탭과 동기화.
  4. **도수 비교 요약 복사 개선** — 제품 카드/팩 행/가격표 행 클릭 시 선택(`.selected`)되고 `#selectedOut`에 `제품명 · 팩 · 가격 (1알 단가)` 표시. `요약 복사` 버튼이 `[도수]`(멀티포컬은 `[가입도] ADD · 우위안` 포함) + `[제품]`을 클립보드에 복사(실패 시 fallback + 토스트). 기존 기록 저장·히스토리 유지.
  5. **온라인 판매 규제 준수 안내** — `#regNotice`로 매장 상담·안내용, 처방(검사) 후 매장 구매, 온라인 판매 아님, KRW 매장 판매가 기준을 KO/EN으로 명확화.
  6. **멀티포컬 처방량 추천 보강** — 멀티포컬 모드 `#mfGuide`: 우위안(오른쪽 OD/왼쪽 OS/모름, `cl_conv_dominant`), SE+ADD 기반 아큐브·알콘·쿠퍼비전·바슈롬 공개 피팅 가이드 초기 선택 추천(레벨·초기 거리 도수·규칙·팁·근거리/원거리 흐림 트러블슈팅), ADD 미입력·+2.50D 초과 경고.
  7. **`sw.js` v90 → v91** · `AI/CURRENT_TASK.md`·`AI/CHANGELOG.md`·`AI/TECHNICAL.md` 갱신.
- **변경 파일**: `contact/index.html`, `sw.js`(v91), `AI/CURRENT_TASK.md`, `AI/CHANGELOG.md`, `AI/TECHNICAL.md`
- **변경 이유**: 노션 「콘택트렌즈 사이트 제작」 안건 합의([까바] UX 개선·PR 구현 / [까비] 검수·배포)에 따른 선행 가능 개선 — 매장 상담 화면 정렬, 고객 보여주기 모드, 빠른 필터, 요약 복사, 멀티포컬 처방량 추천.
- **테스트 결과**: 로컬 http Playwright(`work/contact-verify/verify_ux_mf.py`) **178검사 · 실패 0** — 390×844·1440×900 × KO/EN 콘솔·페이지 오류 0, 외부 요청 0, 가로 넘침 0px, 플레이스홀더 정렬(카드 54·사진 37·플레이스홀더 17 / 가격표 114·88·26), 빠른 필터 조합, 멀티포컬 ADD 경계값(+1.00/+1.50/+1.75/+2.00/+2.25/0/+3.25)별 4사 추천, 우위안 OD/OS/모름, 요약 복사·클립보드, 심플 모드, EN 전환, SW v91·오프라인 재로드. 스크린샷 `work/contact-verify/shots-ux/`.
- **주의사항**: `sw.js` **v91**(공유 캐시). `cl_conv_dominant` 키 추가(기존 키 유지). 미확보 26행 사진·전 라인 도수 스펙은 `[키링]`·`[Muse]` 결과 수신 후 후속 PR로 반영.

---

## 2026-12-18 3차 (12월 휴무표 최신본 갱신 — `/dinner/`·미니앱 2종, `sw.js` v90)
- **날짜**: 2026-12-18
- **작업 내용**:
  1. **규현 병가 12/15~12/31** — 사용자 `"12/15부터 월말까지 규현 님 병가 제외 ㅇㅇ"`. 12/15 `규현(병가시작)` 추가, 12/16·20·24·25·30의 `규현 휴무` 삭제하고 12/15~31 매일 `규현:병가`로 출근·저녁식사 대상에서 제외. `dinner/index.html` `DEFAULT_SCHEDULE`·`mini-apps/dinner-check/index.html`·`mini-apps/myeongdong-work-spanish/index.html`(병가는 `leave`에 `규현(병가)`/`규현(병가시작)`) 세 곳 동일.
  2. **12/18(금) 가빈 휴무 추가** — 휴무 종원·준호·호년·동희·대원·가빈(6명), 조퇴 현석, 출근 14명(규현 병가).
  3. **12/23(수) 석현 조퇴 삭제**.
  4. **반차·연차·메모** — 12/11 가빈 연차(휴무→연차)·현석 반차(12일→)·석현 반차, 12/13 용준·준섭 반차·가빈 반차(4개남음), 12/14 가빈 07:30·규현 반차, 12/17 가빈 07:30, 12/22 메모 `매장회식 · 하이스터 브랜드 담당자 방문(본사 브랜드)`.
  5. **`sw.js` v89 → v90** · 미니앱 2종 `mini-app update` · `AI/CURRENT_TASK.md`·`AI/CHANGELOG.md` 갱신.
- **변경 파일**: `dinner/index.html`, `sw.js`(v90), `AI/CURRENT_TASK.md`, `AI/CHANGELOG.md`, `mini-apps/dinner-check/index.html`, `mini-apps/myeongdong-work-spanish/index.html`
- **변경 이유**: 사용자가 2026-12-18 최신 12월 휴무표 사진을 보내며 `"갱신할때 저녁도 같이"`라고 해 근무표·저녁식사 체크 기본 배포본을 함께 맞춤.
- **테스트 결과**: esprima 구문 검사 3/3 통과 · `schedules/2026-12-off-schedule.md` 31일 전수 대조 불일치 0 · dinner-check와 `/dinner/` 휴무·조퇴·메모 완전 일치 · 라이브 `https://narcionv-dev.github.io/kkabi-office/dinner/` HTTP 200 확인. (로컬 Chromium은 환경에 `libnspr4.so`가 없어 미실행.)
- **주의사항**: `sw.js` **v90**(공유 캐시). `/dinner/`는 기기 `localStorage`의 `dinner_sched_v1` 수정값이 있으면 기본본보다 우선하니, 직접 고친 날이 있으면 ⚙️ 근무표 관리에서 확인 필요. 규현은 12월 말까지 병가(새 달 표가 오면 정상 복귀 여부 반영).

---

## 2026-12-18 2차 (`/contact/` 단일 처방 입력 통합 + 제품 패키지 사진 51컷 보강, `sw.js` v89)
- **날짜**: 2026-12-18
- **작업 내용**:
  1. **단일 처방 입력 통합** — 사용자 `"이거 오른쪽왼쪽하지말고 하나만하고"`. R(오른쪽)/L(왼쪽) `eye-card` 2개와 `R → L 복사` 버튼을 없애고 `처방 도수 (단일 입력)` 카드 1개(`#inputs-rx`·`#res-rx`)로 통합. `state.R`/`state.L` → `state.rx`, localStorage `cl_conv_rx`(첫 저장 때 이전 `cl_conv_R`/`cl_conv_L` 정리·R 값 1회 이전). `buildInputs()`·`renderResults()`·`formatSummaryLine()`·`fitLine()`·초기화 모두 단일 기준, 요약문 R/L 표기 제거(`구면 -4.75 (VD 12mm)` 형식). KO/EN i18n `rightEye`/`leftEye`/`copyRL`/`leftHint` 제거 → `rxEye` 추가, 각주에 사진 출처 안내로 갱신.
  2. **제품 패키지 사진 51컷 추가(12 → 63컷, 63/85 라인, 가격표 88/114행)** — 사용자 `"나머지 상품도 사진 인터넷에서 찾아서 올려줘"`. 공식 브랜드 사이트(acuvue.co.kr 11·coopervision.co.kr 3·myalcon.com 5)와 공식 판매처(다비치마켓·렌즈오더·렌즈링크·렌즈고고)에서 받은 실제 패키지 컷만 흰 배경 합성·WebP 품질 80·최대 800px로 저장. ACUVUE 15/15·CooperVision 11/11·Alcon 13/13·Bausch + Lomb 9/14·Interojo 1/8·Davich Lens 14/24. `LINE_PHOTO`에 51줄 추가, `sw.js` `ASSETS`에 51컷 프리캐시 추가.
  3. **미확보 22라인** — 다른 제품 사진을 돌려쓰지 않고 제외: Bausch + Lomb 5(LACELLE·LACELLE Monthly·Optima 3-Month·ULTRA 1-Day Multifocal·ULTRA Monthly Multifocal) · Interojo 7(Clalen O2O2·Jazz Black·Rhapsody·Soul Brown·Suzy Gray·Clalen Halo Toric·Clalen O2O2 Toric — 앞 4종은 착용컷만 있어 제외) · Davich Lens 10(Aqua 30p·Diary·Doublelic Mix·Grace / Dear B·Miracle / Lovely·New Starry / Aurora·Reve / Dewy·Rosy D / Dear Day·Routine·Aqua Toric).
  4. **`sw.js` v88 → v89** · `AI/CURRENT_TASK.md`·`AI/TECHNICAL.md`·`AI/MASTER.md` 갱신 · `mini-apps/contact-lens-converter/index.html`·`assets/` 동기화 후 `mini-app update`.
- **변경 파일**: `contact/index.html`, `contact/assets/*.webp`(신규 51장), `sw.js`(v89), `AI/CURRENT_TASK.md`, `AI/CHANGELOG.md`, `AI/TECHNICAL.md`, `AI/MASTER.md`, `mini-apps/contact-lens-converter/index.html`·`assets/`
- **변경 이유**: 사용자 지시 `"이거 오른쪽왼쪽하지말고 하나만하고"`·`"나머지 상품도 사진 인터넷에서 찾아서 올려줘"` — 매장에서 손님 앞에 쓰는 도수 변환기를 좌우 두 벌이 아니라 처방 한 벌로 간단히 쓰고, PPTX에 사진이 없던 상품에도 패키지 사진이 보이게 하기 위해.
- **테스트 결과**: 로컬 http Playwright(`work/contact-verify/verify_single_rx.py`) **62검사 · 실패 0** — 390×844·1440×900 콘솔·페이지 오류 0, 가로 넘침 0px, 외부 요청 0, 단일 카드 1개·R/L 문구·DOM 0, 구면 54카드/37사진·토릭 20/17·멀티포컬 11/9 이미지 로드, 가격표 114행/88사진행/63라인, 스텝퍼·저장(`cl_conv_rx`)·기록·EN 전환, SW v89 캐시 63컷·오프라인 재로드 정상. 스크린샷 `work/contact-verify/shots-single-rx/`.
- **주의사항**: `sw.js` **v89**(공유 캐시). 미확보 22라인은 사진 영역을 아예 그리지 않아 깨진 이미지 0. 새 제품 사진이 생기면 `contact/assets/`·`mini-apps/contact-lens-converter/assets/`에 두고 `LINE_PHOTO` 한 줄 + `sw.js` 버전·`ASSETS` 갱신. `cl_conv_R`/`cl_conv_L` 키는 더 이상 쓰지 않음(첫 저장 시 삭제).

---

## 2026-12-18 (`/contact/` 공개 페이지 신설 — 콘택트렌즈 도수 변환기·제품별 사진 12컷, `sw.js` v88)
- **날짜**: 2026-12-18
- **작업 내용**:
  1. **`/contact/` 공개 페이지 신설** — 매장용 콘택트렌즈 도수 변환기 미니앱(`mini-apps/contact-lens-converter/index.html`)을 `contact/index.html`로 배포. 정점간거리(VD) 보정, 구면·토릭·멀티포컬 모드, 추천 상품·규격 매칭, 전체 가격표(114행·85라인), KO/EN, 기록 저장, 오프라인(PWA) 그대로.
  2. **PPTX 제품 사진 전수 추출(슬라이드 1~46, `ppt/media` 14개)** — 제품 패키지 사진은 `image3`~`image14` **12컷**뿐이며 제품 상세 슬라이드 8·9·11·12·14·15·17·18·20·21·23·24에 1:1로 대응. `image1`(전 슬라이드 배경 연출)·`image2`(제품 상세 배경 `CONTACT LENSES` 연출)는 장식용이라 제외. 12컷을 WebP(품질 80·최대 800px·합계 192KB)로 `contact/assets/`에 저장.
  3. **제품 라인 1:1 매칭** — CooperVision 6라인(MyDay Spherical·MyDay Toric·Clariti 1 day·Clariti 1 day Toric·Biofinity·Biofinity Toric) + Alcon 6라인(Dailies Total One·Dailies Total One Toric·Total 30 Spherical·Total 30 Toric·Precision 1 Spherical·Precision 1 Toric). 추천 카드 12/85 라인(구면 6·토릭 6·멀티포컬 0)에 `.prod-photo`(16:9 흰 타일, `object-fit:contain`, `loading="lazy"`, `decoding="async"`, `alt`), 전체 가격표 20/114행에 `.pi-thumb`(58×46). 같은 라인의 30p/90p 행은 그 라인 사진 1장을 공유. 원본 PPTX에 사진이 없는 73개 라인(ACUVUE·Bausch + Lomb·Interojo·Davich Lens 전체 + 쿠퍼비전·알콘의 멀티포컬·Proclear·AIR OPTIX·PRECISION7·Biofinity Energys/XR 등)은 사진 영역을 만들지 않아 깨진 이미지 0.
  4. **페이지 구성** — 상단 `← 까비오피스 홈`(`../`)·`렌즈 도구`(`../fx/`) 링크, `<meta name="robots" content="noindex, nofollow">`, `robots.txt`에 `/kkabi-office/contact/`·`/contact/` Disallow, `contact/manifest.webmanifest` 신규(테마 `#0f62fe`), `../sw.js` 등록. 공개 저장소 안전: **매장 판매가만** 표시(원가·공급가·API 키·개인 연락처 없음). KO/EN 각주에 "제품 사진은 제공된 가격표 자료에 수록된 품목만 표시" 추가.
  5. **`sw.js` v87 → v88** — `/contact/`·`contact/index.html`·`contact/manifest.webmanifest`·WebP 12장 프리캐시 추가, `fallbackFor`에 `/contact/` → `./contact/index.html`.
  6. **미니앱 동기화** — `mini-apps/contact-lens-converter/index.html`에 같은 사진 표시 반영, `assets/` 12장 추가 후 `mini-app update 9d18cca5-dec7-48eb-928e-1ba44533e495`.
- **변경 파일**: `contact/index.html`(신규), `contact/manifest.webmanifest`(신규), `contact/assets/*.webp`(신규 12장), `sw.js`(v88), `robots.txt`, `AI/CURRENT_TASK.md`, `AI/CHANGELOG.md`, `AI/MASTER.md`, `AI/TECHNICAL.md`, `mini-apps/contact-lens-converter/index.html`·`assets/`
- **변경 이유**: 사용자 지시 `"이거 사이트화해서"`·`"사진도 첨부해"`·`"제품마다"` — 매장에서 쓰던 도수 변환기를 공개 사이트로도 열 수 있게 하고, 가격표 PPTX에 든 제품마다의 패키지 사진을 브랜드 대표컷이 아니라 제품 카드·가격 행에 1:1로 보여 주기 위해.
- **테스트 결과**: 로컬 http Playwright(`work/contact-verify/verify.py`) **39검사 · 실패 0** — 390×844·1440×900 콘솔·페이지 오류 0, 가로 넘침 0px, 외부 요청 0, `noindex, nofollow`·manifest·홈/`/fx/` 링크, 구면 6·토릭 6·멀티포컬 0 사진 카드(이미지 로드·`loading=lazy`·`alt`), 가격표 114행 중 20행 사진(12개 라인), EN 각주/alt, 서비스워커 사전 캐시 후 **오프라인 재로드 정상**. 스크린샷 `work/contact-verify/shots/`.
- **주의사항**: 원본 PPTX에 제품 사진이 있는 라인은 12개뿐이라 나머지 73개 라인은 사진 없음이 정상입니다(새 제품 사진이 생기면 `contact/assets/`에 추가하고 `LINE_PHOTO`에 한 줄 추가 → `sw.js` 버전 상향). `sw.js` **v88**(공유 캐시).

---

## 2026-12-17 (`/mark/` PR #38 — 카드 판매가 단일 표시 정리, `sw.js` v87)
- **날짜**: 2026-12-17
- **작업 내용** (까바 `@kkaba1` · PR 만 제출, `main` 직접 푸시·merge 없음 · 브랜치 `fix/mark-pr38-single-price`, 기준 `main` `6fa8a7a`):
  1. **카드당 판매가 1개** — `mark/index.html` `card()`가 기존 자료 가격(`it.price`) 행을 `!p26 && !it.catalogPrices`일 때만 그립니다. 2026 권장소비자가(`price26`)나 카탈로그 가격(`catalogPrices`)이 있는 카드는 **최신 판매가 한 줄만** 보이고, 둘 다 없는 기존 브랜드 행은 `it.price` 한 줄(`소비자가`)이 그대로 남습니다.
  2. **라벨 정리(3언어)** — i18n `legacyPrice` 키 제거(KO `기존 자료 가격` · EN `Legacy dataset price` · 中文 `原数据价格`). 카드 가격 라벨은 `specPrice`(소비자가) · `price26`(2026 권장소비자가) · `catalogPrice`(카탈로그 권장 소비자가) 셋뿐입니다.
  3. **감춘 기존 자료 가격 125건** = 2026 가격과 겹친 국내 행 121 + 호야 앰플리튜드 카탈로그 이력 4(APP15/APP13/APP45/APP43). **가격 값은 데이터에서 지우지 않았습니다** — 표시만 정리.
  4. 화면 수치 무변동 — 14,645건 · 96개 제조사 · 공식 확인 1,670 / 확인 필요 12,975 · 공식 PDF 9종. 판매가 행이 있는 카드 4,485건(2026 727 + 기존 브랜드 3,758) + 카탈로그 가격 블록 20건. `sw.js` **v87**.
- **변경 파일**: `mark/index.html`(`card()` 가격 행 조건·i18n `legacyPrice` 제거), `sw.js`(v87), `AI/CURRENT_TASK.md`, `AI/TECHNICAL.md`, `AI/CHANGELOG.md`, `AI/MARK_COLLECTION.md`, `AI/MASTER.md`
- **변경 이유**: PR #37까지 기존 국내 행 카드에 `2026 권장소비자가`와 `기존 자료 가격`이 두 줄로 겹쳐 서서 매장에서 어느 값이 기준인지 헷갈렸습니다. 최신 판매가 하나만 보이도록 정리했습니다.
- **테스트 결과**: 로컬 Playwright(`work/mark-pr38/verify.py`) **170검사 · 실패 0** — `sw.js` v87, 데이터 모듈·`/fx/` 무수정, 주석 밖 공급가/원가/할인가 0, 390×844·1440×900 × KO/EN/中文 콘솔·페이지 오류 0·가로 넘침 0px·외부 요청 0·카드당 판매가 행 1개 이하, 화면에 `기존 자료 가격` 0, 14,645 카드 전수 렌더에서 기존 라벨 0·판매가 행 4,485(카드당 최대 1), 가격 검색(SULZ 2,100,000 · MY15 2,300,000 · SS3D 250,000+VPB/SFT · LOHAS N40R 600,000만 보이고 550,000 숨김 · 프레지오 무브 INF 300,000(250,000 숨김) · E15 550,000 · 컴포트 맥스 580,000 · 클라비스 GL 420,000 소비자가 유지 · APP15 카탈로그 500,000/550,000만), 도형 패드 9종·복사 버튼.
- **주의사항**: `sw.js` v87(공유 캐시). 기존 자료 가격은 **표시만** 감췄고 `markings.js`의 소비자가 값은 그대로입니다(되돌리려면 `card()`의 `price` 조건만 풀면 됩니다). 공급가·원가·할인가는 데이터에 없습니다. `/fx/` 등 `mark/` 외 경로는 무수정입니다.

---

## 2026-12-17 (`/mark/` PR #37 — 에실로·바리락스·니콘 2026 각인·소비자가 + 호야 2026 소비자가, `sw.js` v86)
- **날짜**: 2026-12-17
- **작업 내용** (까바 `@kkaba1` · PR 만 제출, `main` 직접 푸시·merge 없음 · 브랜치 `feat/mark-pr37-essilor-nikon-2026`, 기준 `main` `6061b89`):
  1. **에실로·바리락스·니콘 2026 신규 국내 각인 154건** (`mark/essilor-nikon-2026-kr.js`) — 에실로 72 · 니콘 82. 에실로코리아 『2026년 10월 권장소비자가격표』 G2~G4(p62~64): 바리락스 XR(Pro 74/TT/6/5·4D, Track/Fit F, Design S/R) · 피지오 익스텐시(일반·KAN `한` 병기·Fit·Track, S/R) · 아이젠(부스트·스타트 RX/여벌·K) · 이머시아(Fit/일반 × Mid/Room) · 니콘 Z 5시리즈(SULZ/SMAZ/PPZ/WZ/ADZ ÷ N5/N4/N3/N1 × 누진대 0/2/4) · LOHAS 홈 · 홈&오피스 프로(H1/H2/H3 ÷ N5~N1) · 솔테스 와이드 프로(RD/N5~N1). 컴포트 맥스(Fit/KAN/일반)는 국내 원문에 카드가 있어 신규 생성 없이 승격만.
  2. **기존 행 공식 확인 승격 97건(키 68)** — 에실로 46(컴포트 맥스·Fit·칸, 리버티 3.0·Fit·클래식) · 니콘 51(LOHAS 액티브·워크·리딩, 프레지오 무브 INF·퍼스트·엔트리, 솔테스 와이드 네오). 니콘 퍼스트·엔트리는 PDF가 `Π`, 국내 원문이 `N` 표기 → 원문 유지 + `Π10` 검색 별칭. 공식 확인 키 1,147 → **1,349**(+202 / 새 키 206 = 신규 202 + PR#36 4키 표기 정정).
  3. **2026 권장소비자가 727건** — 에실로 118 · 니콘 133 · 호야 476(국내 69 + 해외 Grez 호야 407). `price26` 필드로 카드에 `2026 권장소비자가`(기존 국내 행은 `기존 자료 가격` 병기), 아래 `.p26` 줄에 근거 PDF·쪽·코팅 기준. 에실로·니콘 38묶음(XR Pro 260만~아이젠 스타트 여벌 19만, Z 얼티밋 210만~솔테스 네오 17만), 호야 35묶음(`mark/hoya-2026-price.js`, 39쪽 PDF: 마이셀프 270만~언루트 60만, 스텔리파이 콤피 VP/VPB/SFT·단초점/여벌 마크별). **공급가·원가·할인가 없음.**
  4. **레이아웃·각인 안내 패널** `#enLayoutPanel` — G2 바리락스 11제품·G3 아이젠/리버티/이머시아 9제품·G4 니콘 14제품 사양표(굴절률·기본 코팅·음각마크 코쪽/귀쪽 또는 귀쪽/코쪽·도수범위·가입도·누진대) + G6 솔테스 처방 가이드(타입 1~4, 가상 원용아이포인트, NS 15mm/4mm/5mm/N4, 십자포인트 금지). KO/EN/中文.
  5. **PR #36 정정** — 호야 2026 PDF p21의 1.55/1.50 비쥬프로 마크 `E1L`/`E1i1L`/`E21L`/`E2i1L`를 PR #36이 `E11`/`E1i1`/`E21`/`E2i1`로 적은 4행 + 공식 키 4개 정정.
  6. **화면 수치** 14,491 → **14,645**(국내 3,944 → 4,098 + 해외 10,547) · 96개 제조사 불변 · 공식 확인 1,419 → **1,670**(+251) · 확인 필요 12,975 · 공식 PDF **9종** · `STATS.ev.en26` 추가 · `sourceStat` 3언어·정적 dataNote 갱신 · `sw.js` **v86** + 새 모듈 2개 프리캐시.
- **변경 파일**: `mark/essilor-nikon-2026-kr.js`(신규 154행·가격 38·레이아웃), `mark/hoya-2026-price.js`(신규 가격 35), `mark/hoya-2026-kr.js`(E1L 4행 정정), `mark/markings.js`(공식 키 꼬리 206개 + 4키 정정, 기존 국내/해외 리터럴 바이트 동일), `mark/index.html`(attach·price26·패널·i18n 3언어·STATS·수치·Π/슬래시 검색 보정), `sw.js`(v86), `AI/CURRENT_TASK.md`, `AI/TECHNICAL.md`, `AI/CHANGELOG.md`, `AI/MARK_COLLECTION.md`, `AI/MASTER.md`
- **변경 이유**: 주민균 님 제공 에실로코리아 2026년 10월 가격표(71쪽)·22쪽 발췌 PDF와 호야 2026 소비자 가격표(39쪽)를 `/mark/`에 반영 — 매장에서 최신 국내 각인·2026 권장소비자가·레이아웃 기준을 바로 확인하기 위해.
- **검수 후속**: `price26For` 굴절률 허용 정규식에 `(PC)` 접미를 허용해 아이젠 K `1.59(PC)`(280,000원) 가격 누락을 수정했습니다. 가격 카드 수치는 실제 매칭 727건(에실로 118·니콘 133·호야 476 = 국내 69 + 해외 Grez 호야 407)으로 정정했습니다.
- **테스트 결과**: 로컬 Playwright(`work/mark-pr37/verify.py`) **1,260검사 · 실패 0** — 국내/해외 리터럴 바이트 동일, 기존 공식 키 1,147 보존, 새 키 202·모듈 154행·가격 38+35, 공급가/원가 0, 390×844·1440×900 × KO/EN/中文 콘솔·페이지 오류 0·가로 넘침 0px·외부 요청 0, 패널 열림 넘침 0, `SULZ`·`74 / 4D`·`H1/N5`·`e74한`·`Π10`·`E1L` 검색, 공식 확인 필터 1,670, 가격 12종, 도형 패드 9종.
- **주의사항**: `sw.js` v86(공유 캐시). 2026 PDF의 음각마크 표기(π·Π·한)를 그대로 쓰고, 기존 국내 원문의 N/TT 표기는 바꾸지 않았습니다(검색 별칭만 보완). 공급가·원가는 데이터에 없습니다. `/fx/` 등 `mark/` 외 경로는 무수정입니다.
- **스크린샷**: `work/mark-pr37/shots/`(`mobile-390-{ko,en,zh}-{panel,card}.png`, `desktop-1440-{ko,en,zh}-{panel,card}.png`, `en-panel-{m,d}.png`)

---

---

## 2026-12-17 (`/mark/` PR #36 후속 — 검수 지적 2건 정리, `sw.js` v84 → v85)
- **날짜**: 2026-12-17
- **작업 내용** (까비 검수·후속 수정 · `main` 직접 푸시 · PR #36 merge commit `b47a715` 후):
  1. **디자인 타입 이름·설명 3언어화** — `renderLayout()` 의 ◆ 디자인 타입 카드가 데이터 파일(`hoya-2026-kr.js` `layout.design`)의 한국어 표기만 그려 EN/中文 화면에서도 `모던 (부드러운 도수변화)` 처럼 한국어가 노출되던 문제. i18n 사전에 `h26Des{M,A,S,D,E,I,U,O}{n,d}` 16키 × 3언어를 넣고 `designTxt()` 가 사전값 → 데이터값 순으로 고르게 했습니다. 데이터 파일은 그대로(한국어 원문 유지).
  2. **주석 수치 정정** — `mark/hoya-2026-kr.js` 2행과 `mark/index.html` `attachHoya2026()` 주석의 `61건` → `45건`(실제 행 수), 새로 만들지 않은 `발란시스 KR` 을 신규 목록에서 뺐습니다.
  3. **`sw.js` `v84 → v85`** — 위 두 파일이 바뀌어 공유 캐시를 올렸습니다.
- **변경 파일**: `mark/index.html`(i18n 16키×3 + `designTxt()`), `mark/hoya-2026-kr.js`(주석), `sw.js`(v85), `AI/CHANGELOG.md`, `AI/TECHNICAL.md`
- **변경 이유**: PR #36 검수에서 나온 지적 2건. 데이터·각인 수치·레이아웃 표·카드 `.h26` 블록은 PR 그대로이고 화면 동작도 동일합니다.
- **테스트 결과**: 로컬 Playwright — 390×844·1440×900 × KO/EN/中文 콘솔·페이지 오류 0, 가로 넘침 0px, 패널 표 5개, EN/中文 디자인 카드에 한국어 0건, 카드 `.h26` 3언어, 검색(DPI15·SS3D·별칭 12종)·공식 확인 1,419·국내 3,944 회귀 0.
- **주의사항**: EN/中文 디자인 타입 이름은 가격표 한국어 표기의 뜻을 옮긴 것이라 호야 공식 영문·중문 표기와 다를 수 있습니다(공식 표기가 확인되면 그 값으로 바꾸면 됩니다).

## 2026-12-17 (`/mark/` PR #36 — HOYA 2026 소비자 가격표 각인·레이아웃, `sw.js` v84)
- **날짜**: 2026-12-17
- **작업 내용** (까바 `@kkaba1` · PR 만 제출, `main` 직접 푸시 없음 · 브랜치 `feat/mark-pr36-hoya-2026-pdf`, 기준 `main` `0d54607`):
  1. **신규 국내 각인 45건** (`mark/hoya-2026-kr.js`) — 호야 『2026 소비자 가격표』(Ver. 20260401) PDF에만 있는 마크: 다이나믹 프리미엄 KR 인디비주얼 `DPI15/DPI13/DPI1L·DPI45/DPI43/DPI4L` · 다이나믹 프리미엄 KR `DPK…` 6 · 다이나믹 씨미트 KR `DK…` 6 · 스텔리파이 콤피 `SS3D·SF3D·SS1D·SF1D` · 스텔리파이 단초점·여벌 `SA3·SA2·SL3·SL` · 스텔리파이 여벌 `SDS5·SDS3·SA5` · 비쥬프로 올데이 `E11·E13·E15·E17` + 인디비주얼 `E1i1…E1i7` · 플렉스 `E21…E27` + 인디비주얼 `E2i1…E2i7`.
  2. **중복 확인 후 승격 504건** — 발란시스 KR(`LK11~LK47`)·라이프스타일 발란시스(`LB11~LB47`)·언루트·앰플리튜드는 국내 원문 엑셀에 가격과 함께 있어 새 행을 만들지 않고 기존 행에 근거만 부여(국내 32건). 해외 행은 마이셀프 `MY/MYP` 60 · 라이프스타일4 `LS` 90 · 워크스타일3 105 · 워크스타일 비즈니스 5 · 워크스마트 5 · 슈퍼리더 4 · 싱크3 프로 `SYi` 5 · 누릭스 V+ 5 · 언루트 4 · 앰플리튜드 12 등 427건. **키 887 → 1,147(+260)** · **공식 확인 항목 915 → 1,419(+504)**.
  3. **레이아웃·최소 가공 조건(33~39쪽)** — `/mark/` 상단에 `📐 HOYA 2026 레이아웃 · 최소 가공 조건` 접이식 패널 추가: 누진대별 EP 기준 상·하부림 최소(16mm 12/20 · 15mm 12/19 · 14mm 12/18 · 13mm 12/17 · 12mm 11/15 · 11mm 11/14), 워크스타일3 18~24mm(F·N·최소 EP 높이·최소 B), 제품별 EP 조건(워크스타일 비즈니스·워크스마트 400 12/18 · 슈퍼리더 18/10 · 싱크3·누릭스 V+·비쥬프로 10/16), 가입도 코드(0.75D 07 ~ 3.50D 35 · F/B/W · 1.75D F=17F · +2.00=200), 디자인 타입(마이셀프 프로파일 M/A/S/D/E · 라이프스타일4 I/U/O), 각인 위치. 근거가 같은 카드에는 `.h26` 블록으로 국내 표기·해당 최소 조건·디자인 타입을 붙임.
  4. **국내 표기 별칭** — 해외 DB 행을 매장에서 쓰는 한국어 이름으로도 찾게 함(싱크3 프로 → Sync IIIi, 마이셀프 → Hoyalux iD MySelf, 라이프스타일4, 워크스타일3, 누릭스 V+, 언루트 등 12종).
  5. **`STATS`·근거 문구 3개 언어** — `ev.hoya26` 추가(504), `sourceStat` KO/EN/中文·정적 `dataNote`·meta를 공식 PDF 8종·14,491건·1,419/13,072로 갱신.
  6. **`sw.js` `v83 → v84`** — `0d54607`(`/fx/` 근시억제)이 v83을 사용 중이라 충돌 방지로 v84, `./mark/hoya-2026-kr.js` 프리캐시 추가. `/fx/`는 건드리지 않음.
- **변경 파일**: `mark/index.html`(레이아웃 패널·`.h26` 카드 블록·`attachHoya2026()`·별칭·i18n 3언어·수치), `mark/markings.js`(공식 확인 키 260개 추가), `mark/hoya-2026-kr.js`(신규), `sw.js`(v84), `AI/CURRENT_TASK.md`, `AI/TECHNICAL.md`, `AI/CHANGELOG.md`, `AI/MARK_COLLECTION.md`
- **변경 이유**: 주민균 님 제공 호야 2026 소비자 가격표 PDF를 `/mark/` 누진 마크 검색기에 반영 — 매장에서 각인으로 렌즈를 식별할 때 최신 국내 제품명·각인과 최소 가공 조건을 바로 보기 위해.
- **테스트 결과**: 로컬 Playwright(`work/hoya2026/verify.py`) **187검사 · 실패 0** — 데이터 불변식(국내 3,883 리터럴·기존 887키 그대로), 390×844·1440×900 × KO/EN/中文 콘솔 0·가로 넘침 0px·카드 24·외부 요청 0, 신규 45각인 검색·배지, 레이아웃 블록·패널, 별칭 검색, 회귀(검색 12종·도형 패드 9종·제조사 칩 97·Clic 카드).
- **주의사항**: `sw.js` v84(공유 캐시). `DPI`/`DPK`/`DK`는 다른 마크이므로 합치지 않음. PDF의 `(-)`는 각인 없음, `1L`은 1.55/1.50 자리. 2차 DB 행 승격은 **공식 문서에 인쇄된 각인과 일치할 때만**(PR #35부터의 규칙). `mark/` 외 경로(`/fx/` 등)는 무수정.
- **스크린샷**: `work/hoya2026/shots/` (`v84-mobile-390-{ko,en,zh}-panel.png` · `v84-desktop-1440-*.png` · `card-ko-visupro.png` · `v84-mobile-390-ko-layout.png`)

## 2026-12-17 (`/fx/` 어린이 근시억제 카드 — 마이오스마트 D.I.M.S. · 스텔리스트 H.A.L.T. 실데이터, `sw.js` v83)
- **날짜**: 2026-12-17
- **작업 내용** (까비 구현·검증·배포 · `main` 직접 푸시 · `mark/` 무수정):
  1. **4번 섹션 신설** — `#myopiaCard` 안에 `4 · 대표 근시억제 렌즈 비교` 영역을 추가해 **HOYA 마이오스마트(D.I.M.S.)** 와 **에실로 스텔리스트(H.A.L.T.)** 를 같은 구조로 나란히 배치(≥860px 2열 · 모바일 세로).
  2. **HOYA 마이오스마트(D.I.M.S.)** — 『마이오스마트 가격표 시안 R3』 PDF 실데이터: 제품 4종 소비자 권장가(마이오스마트 MS코팅 52만 원 · 풀컨트롤 57만 원 — 내구성 강화·블루라이트 차단·전면 항균·99.9% UVA/UVB 차단 · 카멜레온 Gray 변색+풀컨트롤 57만 원 · 선버드 Gray 편광+MS코팅 57만 원) · 중심 클리어 존 Ø9.4 mm · D.I.M.S. 존 Ø33 mm(+3.50 D) 구조 도해 · 클리어/선케어 도수 범위(최대 −13.00D / −10.00D · 난시 −4.00D · 합도수 · 프리즘(단안) 3△ · 직경 75/70/65/60mm별 범위) · 수허 21-265호 · `US 2017/0131567 A1` · 8년 임상(IMC 2024) · 97%(HOLK sales data, 3단계 이상 시력변화 3%) · 1천만 장+(2024 ISRA data).
  3. **에실로 스텔리스트(H.A.L.T.)** — 『에실로코리아 2026년 10월 소비자가격표』 PDF 실데이터: Rx 52만 원 · 폴리카보네이트(PC) · Crizal Rock 코팅(Blue-violet 400~455nm 보호) · 중심 단초점 선명 영역 Ø9 mm · 근시 억제 존 Ø57.1 mm에 고도화 비구면 마이크로렌즈 1,021개·11개 링 · 도수 0.00~−12.00D(난시 −4.00D·합도수 −12.00D) · 미국 FDA 승인 · 식약처 임상자료 심사 완료(조협-2026-19-053) · 근시 진행 2년 평균 71% 억제(미국 9개 클리닉 6~12세 2년 임상).
  4. **기존 시뮬레이션 유지·정합** — 일반 단초점↔근시억제 단면·착용 시야·6년 진행 예시는 그대로. 주변부 부가 기본값을 D.I.M.S. 실측 +3.50 D(슬라이더 기본값·표시 −3.50D)로 맞추고, 미세렌즈 링을 9.4/33 mm 비율에 맞춤(클리어 존 r13.2 · 바깥 링 7줄). 
  5. **KO/EN/中文** — 신규 i18n 키 54개씩 3개 언어 모두 반영(제목·칩·도해·제품·도수·근거·출처).
  6. **`sw.js` `v82 → v83`** — 프리캐시 목록 변동 없음(`fx/index.html` 이미 포함).
- **변경 파일**: `fx/index.html`(CSS·`#myopiaCard` 마크업·myo i18n 3언어·myoAdd 기본/링), `sw.js`(v83), `AI/CURRENT_TASK.md`, `AI/TECHNICAL.md`, `AI/CHANGELOG.md`
- **변경 이유**: 사용자 요청 — 호야 마이오스마트 가격표 PDF 실데이터 적용 + [Steering] 에실로코리아 2026년 10월 소비자가격표 PDF의 스텔리스트 공식 스펙 병행 반영(두 대표 제품 비교).
- **테스트 결과**: 로컬 Playwright(`work/fx-myopia-verify.py`) **298검사 · 실패 0** — 390×844·1440×900 × KO/EN/中文 카드 열기·접기 / 토글 / 링 / 나이 슬라이더 / 시야 패널 / 언어 버튼 전환 / 콘솔·페이지 오류 0 / 가로 넘침 0px / i18n 키 누락 0 / 두 제품 문구·타언어 잔존 0. 라이브 GitHub Pages 배포 success 확인 후 라이브 스크린샷 `work/fx-myopia-shots/live-myopia-390.png`.
- **주의사항**: `sw.js` v83(공유 캐시). 계획서의 `#tryMyopiaCard`는 실제 마크업 id `#myopiaCard`(data-fold=`myopia`)를 가리킴 — id 변경 없이 작업. 소비자 권장가/가격만 표기하고 안경원 공급가는 제외. `mark/`는 까바 PR #36 작업 중이라 건드리지 않았습니다.
- **스크린샷**: `work/fx-myopia-shots/local-myopia-{390,1440}.png`, `local-brands-{390,1440}.png`, `local-try-{390,1440}.png`, `live-myopia-390.png`

## 2026-12-17 (`/mark/` PR #35 — HOYA 69건 · Shamir/KODAK 149건 공식 확인 승격, `sw.js` v82)
- **날짜**: 2026-12-17
- **작업 내용** (까바 `@kkaba1` · PR 만 제출, `main` 직접 푸시·자동 merge 없음 · 브랜치 `feat/mark-pr35-hoya-shamir-kodak`, 기준 `main` `674c751`):
  1. **HOYA 공식 확인 69건 승격** — 근거 `HOYA Centration Chart Book 2023`. Muse v3 `0-hoya-apply-patch.md`의 57키를 현재 `main` 해외 10,547행과 전수 대조해 **누락 0 · 기존 공식 키 697개와 겹침 0 · 새 키가 맞히는 항목 정확히 69건(딸린 승격 0)** 확인. 구성: Clic-Optic 47키/47건 · Grez Optic 10키/22건(Grez `Sync III` 6키가 이측 5/9/13 각 3건 = 18건 승격). 불일치 10건(`Grez Optic|HOYA|Amplitude Mini BKS|A` 5건 · `Grez Optic|HOYA|Tact 40 BKS / Tact 60 BKS|T` 5건)은 미포함, 마크 미기재 3건은 이미 EPIC 2020 공식 확인 상태라 기존 근거 유지. 키 형식은 `출처|제조사|제품명|비측각인(ns[0])`(57키 모두 실데이터 키와 100% 일치).
  2. **Shamir/KODAK 공식 확인 149건 승격** — 근거 `Shamir SHA-REF-MAR-032725 PDF` 138건(122키) · `KODAK Semi-Visible Marks PDF` 11건(11키: Signet Armorlite 3 + VERRES KODAK 8). 후보 151건(SHAMIR 140 · Signet Armorlite 3 · VERRES KODAK 8)을 현재 데이터와 전수 대조해 전원 존재·제품명·건수 일치 확인. **보수 제외 2건**: Clic-Optic `Driver Intelligence Sun`/`Moon` PAL 1.59(비측 `DI*PC`, 기존 MFH 11 vs 공식 18 불일치) → 151건 중 149건 반영. 불일치 38건·확인 필요 341건·표에 없음 154건은 미승격 유지. `Autograph InTouch` 접두 허용 54건 포함.
     - **키 형식 교정**: 검증 문서가 제시한 `ns` 배열 전체를 `; `로 이은 키는 실제 `vkey`(첫 번째 비측각인 `ns[0]`)와 맞지 않아 다중 `ns` 15행이 누락될 수 있어, HOYA 패치안과 같은 `출처|제조사|제품명|ns[0]` 형식으로 생성했습니다.
     - `Grez Optic|SHAMIR|Duo`는 같은 제품명 7행 중 공식 픽토그램과 문자 그대로 일치하는 `♫` 1행만 승격했습니다.
  3. **`STATS`·근거 문구 3개 언어** — `ev`에 `hoya`·`shamir`·`kodak` 추가, 키 출처가 Grez/Clic인 승격분은 **항목 수**로 집계(HOYA 57키 69건 · Shamir 122키 138건 · KODAK 11키 11건). `sourceStat` KO/EN/中文과 정적 `dataNote`·`markings.js` 머리말·`index.html` 주석을 공식 PDF 7종으로 갱신.
- **데이터 변화**:
  | 항목 | v81 | 이번 PR (v82) |
  | --- | --- | --- |
  | 화면 총 건수 | 14,446 | 14,446 (변동 없음) |
  | `OPTICIAN_MARKINGS_OFFICIAL` 키 | 697 | **887 (+190)** |
  | `공식 확인` | 697 | **915 (+218)** |
  | `카탈로그 확인 필요` | 13,749 | **13,531** |
  | 공식 확인 근거 | 4종 | **7종** (HOYA 69 · Shamir 138 · KODAK 11 추가) |
- **변경 파일**: `mark/markings.js`(공식 키 190개 꼬리 추가 + 머리말), `mark/index.html`(STATS·statVars·sourceStat 3개 언어·정적 dataNote·주석), `sw.js`(v82), `AI/CHANGELOG.md`, `AI/CURRENT_TASK.md`, `AI/TECHNICAL.md`, `AI/MARK_COLLECTION.md`, `AI/MASTER.md`, `AI/UX.md`
- **변경 이유**: Muse v3 공식 차트북·각인표 대조분 중 현재 데이터와 정확히 일치하는 승격분을 `/mark/`에 반영(2026-12-17 까바 "확인하고 데이터 교차 확인해서 적용해봐").
- **테스트 결과**: 로컬 Playwright Chromium(`work/kkabi-mark-v6/verify.py`) **204검사 · 실패 0** — 데이터 불변식(국내 3,883 리터럴·기존 697키 리터럴 보존, 새 키 190개·218건) · 390×844/1440×900 × KO/EN/中文 콘솔·페이지 오류 0 · 가로 넘침 0px · 외부 요청 0 · 동적/정적 숫자 915/13,531/7종 · HOYA·Shamir·KODAK 승격/미승격 카드 검증 · 보수 제외 2건 확인 필요 유지 · 도형 패드 9종 · 필터·제조사 짝 9쌍·복사·카메라 폴백·호야 카탈로그 16건 회귀 0
- **주의사항**: `sw.js` v82. 새 키는 `출처|제조사|제품명|비측각인(ns[0])` 형식이며 `ns` 전체를 이은 키는 쓰지 않습니다. 한미스위스광학 C3 차트(2017년 이미지형 PDF 육안 판독)와 JIC VISION 다비치PB 게시판 20건(제목만 있어 굴절률·재질·MFH 없음)은 교차 검증 결과만 정리하고 데이터에는 넣지 않았습니다. Clic-Optic `KODAK Unique Infinite` 4건은 MFH 14mm(기존) vs 13mm(보조 기술표) 차이가 있으나 각인 코드 `KUI` 일치로 승격을 유지했습니다.
- **스크린샷**: `work/kkabi-mark-v6-shots/mark-v82-{mobile-390,desktop-1440}-{ko,en,zh}.png`, `mark-v82-mobile-390-ko-{top,pad,brandchips,clic-card,filter}.png`

## 2026-12-16 (`/mark/` PR #34 — Clic-Optic 5,420건 반영 · 화면 14,446건, `sw.js` v81)
- **날짜**: 2026-12-16
- **작업 내용** (까바 `@kkaba1` · PR 만 제출, `main` 직접 푸시·자동 merge 없음 · 브랜치 `feat/mark-clic-optic-5420`, 기준 `main` `6ee5ea0`):
  1. **Clic-Optic 수집분 2,100 → 5,420건 병합** (`work/clic-optic/markings.json`, 2026-12-16 13:55 수집 · 커버리지 78.5%)
     - 기존 v78 Clic-Optic 2,100건은 새 5,420건에 **값 변경 없이 전부 포함**됨을 확인(누락 0) → 신규 **+3,320건** 추가
     - 변환 규칙은 v78과 동일: 비측 `nasal[].codes[]` 평탄화 → `ns[]`, 이측 `temporal.code` → `tx`(코드 없으면 `로고형`), `axial` 코드 → `ax[]`, `fittingHeight` → `f`, `index` → `i`, `material` → `m`. 값 추측·보간 0
     - **제조사 표기 정규화 (PR #32 규칙 준수)**: `merge.py`의 `brand_norm()` + 기존 다른 출처의 정규 표기를 적용 — `Carl Zeiss` → `CARL ZEISS`(341) · `MEGA OPTIC` → `Mega Optic`(154) · `OPTISWISS` → `Optiswiss`(275) · `OPHTALMIC` → `Ophtalmic`(155). 신규 제조사 15곳은 원문 표기 그대로
     - **중복 접기 (v78 규칙 준수)**: 제조사·제품명·굴절률·비측각인이 모두 같은 `RODENSTOCK MyCon 2` 4건(1.50·1.60·1.67·1.74)이 Grez Optic과 Clic-Optic 양쪽에 있어, Grez 쪽 4행을 접고 Clic 행에 `src: ["Grez Optic"]` 기록. 기존에 접혀 있던 `MyCon` 4행의 `src`도 그대로 이어받아 Clic-Optic 교차 출처 **8행**(누적 접힘 8건)
     - 국내 3,883건 리터럴·`OPTICIAN_MARKINGS_OFFICIAL` 697키 리터럴은 v80과 **바이트 동일**, 다른 해외 출처 행(Grez·EPIC·OptoGrid·ABDO 2020·ABDO 2018·Varilux)은 접힌 4행 외 값·순서 그대로
  2. **화면 숫자 동기화** — `mark/index.html`의 정적 메타 설명·부제·데이터 주석을 `14,446건 · 96개 제조사 · 국내 3,899 + 해외 10,547 · 공식 확인 697 / 확인 필요 13,749`로 맞춤(동적 계산은 원래 데이터에서 바로 셈)
  3. **`sw.js` `v80 → v81`** — 프리캐시 목록 변경 없음(`mark/markings.js`·`mark/index.html` 이미 포함)
  4. **문서 갱신** — `AI/CURRENT_TASK.md`(PR #34 항목) · `AI/MARK_COLLECTION.md`(건수·규칙·재생성 경로) · `AI/MASTER.md` · `AI/TECHNICAL.md` · `AI/UX.md`의 `/mark/` 수치
- **데이터 변화**:
  | 항목 | v80 | 이번 PR (v81) |
  | --- | --- | --- |
  | 화면 총 건수 | 11,130 | **14,446** |
  | 국내(화면) | 3,899 (원문 3,883 + 호야 카탈로그 16) | **3,899 그대로** |
  | 해외 | 7,231 | **10,547** (Clic-Optic 2,100 → 5,420 · Grez 4,344 → 4,340) |
  | `mark/markings.js` 행 수 | 11,114 (3,883 + 7,231) | **14,430 (3,883 + 10,547)** |
  | 제조사 칩 | 81 | **96** (+`제조사 미상` 7건 별도) |
  | `공식 확인` | 697 | **697 그대로** (Clic-Optic 승격 0) |
  | `카탈로그 확인 필요` | 10,433 | **13,749** |
  - 출처별 해외: Clic-Optic 5,420 · Grez Optic 4,340 · EPIC 2020 465 · ABDO 2020 156 · OptoGrid 90 · ABDO 2018 56 · Varilux 2026 20
  - Clic-Optic 신규 제조사 15곳: MONT-ROYAL(228) · CODIR(121) · INDO OPTICAL France(200) · HEPHILENS - PRATS FRANCE(110) · OPTIC 2000(92) · VOLCANE(51) · VERRES KODAK(36) · LEICA EYECARE(28) · ADN OPTIS(26) · DIVEL FRANCE(25) · LESA FRANCE(21) · GREICHE & SCAFF(12) · KRYS(9) · OPTICAL CENTER(8) · optovision(87)
- **변경 파일**: `mark/markings.js`(1.34MB → 1.87MB), `mark/index.html`(정적 숫자 3곳), `sw.js`(v81), `AI/CHANGELOG.md`, `AI/CURRENT_TASK.md`, `AI/MARK_COLLECTION.md`, `AI/MASTER.md`, `AI/TECHNICAL.md`, `AI/UX.md`
- **변경 이유**: Clic-Optic 공개 카탈로그 추가 수집분 5,420건을 `/mark/`에 반영해 해외 렌즈 각인 검색 범위를 넓히되, PR #32·#33에서 정립한 제조사 정규화·분류·중복 제거·공식 확인 규칙을 깨지 않도록 병합
- **테스트 결과** (로컬 Playwright Chromium, `work/kkabi-mark-v5/verify.py`): **151검사 · 실패 0**
  | 항목 | 결과 |
  | --- | --- |
  | 데이터 불변식 | 국내 3,883 리터럴·공식 697키 리터럴 v80과 바이트 동일 · 해외 10,547 · 출처별 건수 일치 · MyCon 2 4행 접힘 · Clic-Optic 승격 0 · sw v81 |
  | `/mark/` 390×844 · 1440×900 × KO/EN/中文 | 콘솔·페이지 오류 **0**, 가로 넘침 **0px**, 외부 요청 **0건**, 카드 24건, 자리표시자 0 |
  | 화면 숫자 | 부제 14,446건 · 96개 제조사 · 국내/해외 3,899+10,547 · 공식 확인 697 / 확인 필요 13,749 |
  | Clic-Optic 반영 | 제조사 칩 97개(96+미상) · 신규 15곳 칩 숫자=데이터 · 대표 칩 클릭 결과 일치(228/121/296/87/200) · 고유 코드 `K2F T67` 1건(SHAMIR KEYLENS FULL FIT · `Clic-Optic` · `카탈로그 확인 필요`) · `J2P` → MyCon 2 1건 출처 배지 `Clic-Optic · Grez Optic` |
  | 도형 패드 9종 | 검색어 없음/`P`/`1.60`/`니콘`/`ZEISS` → 버튼 숫자 = 누른 뒤 결과 건수 (검색어 없음: ○1 △2 □5 ◇0 ☆0 *2,044 +459 /755 -335) |
  | 필터 | 굴절률 6종(1.50 3,185 · 1.53 687 · 1.55~1.60 4,425 · 1.67 2,891 · 1.74+ 1,945 · 미기재 1,313) · MFH 5종(le 3,155 · mid 4,114 · ge 567 · none 6,610) 칩 숫자=결과 건수 · 공식 확인 필터 697건 |
  | 제조사 짝 9쌍 | 국내↔영문 양방향 일치(니콘 102/441 · 호야 126/1,374 · 에실로 220/762 · 로덴스톡 298/1,259 · 세이코 124/447 · 펜탁스 241/181 · 토카이 190/200 · 소모 240/4 · 자이스 314/882) · `니콘·NIKON`·`자이스·CARL ZEISS` 칩 하나 · 제조사 미상 7건 |
  | 복사·카메라 | 복사 버튼 토스트 `복사했어요` · 카메라 미연결 폴백 안내 정상(오류 0) · 패널 닫힘 |
  | 호야 카탈로그 유지 | `APX13` 1건(350,000) · `APP13` 1건(320,000원+450,000 이력 Ver. 20260401) |
  | 회귀 검색 | `P` 10,637 · `DEM50` 3 · `65 60` 913 · `니콘` 543 · `*` 2,044 · `APP` 14 · `ZEISS` 1,196 · `KODAK` 88 · `Optiswiss` 296 |
  | 스크린샷 | `work/kkabi-mark-v5-shots/mark-v81-{mobile-390,desktop-1440}-{ko,en,zh}.png`, `…mobile-390-ko-{top,pad,brandchips,clic-card,filter}.png` |
- **주의사항**: ① 이 PR은 **PR 제출까지만**이며 병합·배포는 까비·주민균 몫입니다. ② Clic-Optic은 2차 DB이므로 `OFFICIAL_VERIFIED` 승격 대상이 아닙니다. ③ 재생성 스크립트는 `work/kkabi-mark-v5/build_markings_v5.py`이며, 입력 `work/clic-optic/markings.json`이 이후 더 늘면 다시 실행하면 됩니다(국내 리터럴 무변경 재사용). ④ Clic-Optic 카탈로그 커버리지는 6,908건 중 5,420건(78.5%)으로 아직 일부 브랜드·제품이 남아 있습니다.

---

## 2026-12-16 (`/mark/` PR #33 — 호야 앰플리튜드 카탈로그 이식 + PR #32 후속 3건, `sw.js` v80)
- **날짜**: 2026-12-16
- **작업 내용** (까바 `@kkaba1` · PR 만 제출, `main` 직접 푸시·자동 merge 없음 · 브랜치 `feat/mark-hoya-amplitude-and-followup`, 기준 `main` `a814105`):
  1. **호야 앰플리튜드 카탈로그(2026-04-01판 v40 p.12) 이식** — `mark/hoya-amplitude-20260401.js` 신규
     - **신규 카드 16건**: 앰플리튜드 맥스 8(APX15·APX13·APX11L·APX12L·APX45·APX43·APX41L·APX42L) + 앰플리튜드 클래식 8(APC15·APC13·APC11L·APC12L·APC45·APC43·APC41L·APC42L) — 굴절률 1.50·1.55·1.60·1.67 × 누진대 11/14
     - **기존 플러스(APP) 4건 가격 이력**: APP15·APP13·APP45·APP43 — 제조사·제품명·굴절률·누진대·마크가 **정확히 1건 일치**하고 기존 가격이 기준값(420,000/320,000원)과 같을 때만 카탈로그 가격을 덧붙임. 기존 값은 지우지 않고 `기존 자료 가격` 라벨로 함께 보여 줌
     - 카탈로그에 **각인 위치·MFH·가격 단위(한 장/한 쌍)가 적혀 있지 않아** 비측·이측 도식 대신 `제품마크 … · 위치 미확인` 표기, MFH `미기재`(수치 필터 미포함 · `미기재` 필터 포함), `공식 확인` 배지 **미부여**(배지 `국내 · 호야 카탈로그`, 검증은 `카탈로그 확인 필요`). 복사 문구도 `비측 —` 대신 같은 제품마크 문구
     - 국내 데이터에 **같은 검색 코드가 이미 있으면 그 행만 건너뛰고**(두 번째 카드·기존 카드 변경 없음) 나머지 행은 그대로 처리 — 패치 원본의 `return`(첫 중복에서 루프 전체 중단)을 `continue`로 바로잡음
  2. **PR #32 후속 3건**
     - **EPIC 2020 10행 제조사·제품명 복원**: 원인은 색인 파서가 본문에서 머리글 낱말(`Lens`·`Name`·`Company`·`Item`)을 **텍스트로 걸러 낸 것** — 회사명 `Landon Lens` → `Landon`, `Nassau Lens Company` → `Nassau`, `Shore Lens Company` → `Shore` 로 잘리고 남은 `Lens …`가 제품명 앞에 붙었습니다. 머리글 줄은 y좌표로 이미 걸러지므로 텍스트 조건을 없애(`work/external-markings/patch_epic_index.py`) 원문대로 복원 → 색인 493행 중 **바뀐 행은 정확히 이 10행**(`Landon Lens` 6 · `Nassau Lens` 1 · `Shore Lens` 3)
     - **정적 HTML 부제**: JS가 덮어쓰기 전 텍스트 `93개 제조사` → **81개 제조사**(아래 제조사 칩 수 변화 반영). `markings.js` 머리말·`AI/MASTER.md`의 같은 수치도 함께 맞춤
     - **`AI/CHANGELOG.md` 수치 오기**: 국내 `NIKON` 검색 `110건` → **102건**(같은 문서 검증표의 102와 일치)
  3. **부수 수정**: 카드 출처 배지의 `title`에 남아 있던 자리표시자(`{varilux}` 등)를 실제 숫자로 채움(`tf('sourceStat', statVars())`)
- **데이터 변화**: 화면 카드 **11,114 → 11,130건**(국내 3,883 → 3,899 · 해외 7,231 그대로 · 호야 카탈로그 16건은 `markings.js` 가 아니라 화면에서 붙음) · 제조사 칩 **84 → 81개** · `공식 확인` **697건 그대로** · `카탈로그 확인 필요` 10,417 → **10,433건**
  - `mark/markings.js` 자체의 행 수는 **11,114건(3,883 + 7,231) 그대로**입니다 — 카탈로그 카드는 브라우저에서만 합칩니다(가격·판본이 바뀌면 그 파일만 고치고 `edition`을 올리면 됨). 국내 3,883건 리터럴은 바이트 그대로, 해외 7,231건은 EPIC 10행의 제조사·제품명만 바뀌었습니다
- **변경 파일**: `mark/hoya-amplitude-20260401.js`(신규 · 4.0KB), `mark/index.html`, `mark/markings.js`(머리말 + EPIC 10행), `sw.js`(v80 · 프리캐시에 신규 파일 추가), `AI/CHANGELOG.md`, `AI/MARK_COLLECTION.md`, `AI/CURRENT_TASK.md`, `AI/MASTER.md`
- **변경 이유**: ① 매장에서 보는 호야 앰플리튜드 맥스·클래식 제품마크(APX/APC)와 카탈로그 권장 소비자가를 찾을 수 없었고, ② PR #32 검수에서 EPIC 2020 10행의 제조사·제품명 쪼개짐과 정적 부제의 낡은 숫자, CHANGELOG 수치 오기가 지적됨
- **테스트 결과** (로컬 Playwright Chromium, `work/kkabi-mark-v4/verify.py`): **127검사 · 실패 0**
  | 항목 | 결과 |
  | --- | --- |
  | `/mark/` 390×844 · 1440×900 × KO/EN/中文 | 콘솔·페이지 오류 0, 가로 넘침 0px, 외부 요청 0건, 카드 24건, 자리표시자(`{total}` 등, title·placeholder 포함) 남김 0 |
  | 화면 숫자 | 부제 11,130건 · 국내/해외 3,899+7,231 · 공식 확인 697 / 확인 필요 10,433 · 제조사 81 |
  | 신규 카드 16개 | 코드마다 정확히 1건 검색 · `제품마크 APX13 · 위치 미확인` · 카탈로그 가격 2종 + `호야 카탈로그 원문 p.12` 링크 · 도식 없음 · `공식 확인` 배지 없음 · MFH `미기재`(수치 필터 제외, `미기재` 필터 포함) · 복사 문구에 `제품마크` |
  | 기존 플러스 4건 | APP13/15/43/45 각 1건, 기존 자료 가격(320,000/420,000원)과 카탈로그 가격 이력이 함께 표시, 도식 유지 |
  | EPIC 복원 10행 | `Landon` 12건(EPIC 6 + Grez 6) · `LANDON LENS` 칩 12건 · 제품명 앞 `Lens` 접두사 0건 · `NASSAU LENS`·`SHORE LENS` 칩 존재 |
  | 도형 패드 9종 | 검색어 없음/`P`/`1.60`/`니콘`/`앰플리튜드` → 버튼 숫자 = 누른 뒤 결과 건수 |
  | 제조사 짝 9쌍 | 국내↔영문 양방향(호야 126/1,136 · 니콘 102/426 · …), `니콘·NIKON` 칩 하나, `제조사 미상` 7건 |
  | 공식 확인 필터 | 697건, 카탈로그 신규 카드 미포함 |
  | 회귀 검색 | `P` 7,859 · `DEM50` 3 · `65 60` 870 · `니콘` 528 · `*` 1,087 · `APP` 13 |
  | 스크린샷 | `work/kkabi-mark-v4-shots/mark-v80-{mobile-390,desktop-1440}.png` |
- **주의사항**: ① 이 PR은 **PR 제출까지만**이며 병합·배포는 까비·주민균 몫입니다. ② 호야 카탈로그 파일은 `markings.js` 바깥(`mark/hoya-amplitude-20260401.js`)에 두었습니다 — 가격이 바뀌면 이 파일만 고치고 `edition`을 올리면 됩니다. ③ 카탈로그의 가격 단위(한 장/한 쌍)와 각인 위치는 원문에 없어 **비워 둔 채 화면에 그 사실을 적었습니다** — 확인되면 그때 채웁니다. ④ `AI/TECHNICAL.md`의 `/mark/` 데이터 설명(해외 900행 등)은 v78 이전 기준으로 남아 있습니다.

---

## 2026-12-15 (`/mark/` 해외 데이터 통합 11,120건 · 공식 PDF 611건 승격 · 후속 개선 3건, `sw.js` v78)
- **날짜**: 2026-12-15
- **작업 내용** (까바 `@kkaba1` · PR 만 제출, `main` 직접 푸시·자동 merge 없음):
  - **데이터 통합**: `mark/markings.js` 해외분을 **900 → 7,237건**으로 확장. 국내 `OPTICIAN_MARKINGS_KR` 3,883건은 **바이트 그대로**(추출 리터럴 SHA-256 `e6370f53…` 동일, v77과 무변경)
    - **Clic-Optic 2차 DB 2,100건**(비로그인 공개 API 수집분, 기존 900건 포함) — v77과 같은 변환 규칙(비측 각인 평탄화·이측 코드, 값 변경 0)
    - **해외 5종 5,141건**: Grez Optic 4,348 · EPIC 2020 471 · OptoGrid 182 · ABDO 2018 120 · Varilux 2026 20
    - **중복 제거 4건**: 제조사·제품명·굴절률·비측각인이 모두 같은 Clic-Optic↔Grez Optic 항목 4건(RODENSTOCK MyCon 1.50/1.60/1.67/1.74)만 접고, 접힌 출처는 `src` 목록에 남김 → **총 11,120건**(3,883 + 7,237) · 제조사 표기 116종(대소문자 통일 시 114)
    - 값은 전부 수집 원문. `-`·빈 값 임의 채움 0건(EPIC 471건은 원문에 각인 코드가 그림뿐이라 `ns` 빈 값 그대로)
  - **검증 상태 승격 611건** — 공식 PDF 출처만 `OFFICIAL_VERIFIED` 등록, 카드에 근거 문자열 배지 표시
    | 자료 | 연도 | 승격 | 근거 표기 |
    | --- | --- | --- | --- |
    | Varilux Design & Material Engraving Symbols Guide | 2026 | 20 | `Varilux 2026 PDF` |
    | Vision Council EPIC eBook | 2020 | 471 | `EPIC 2020 PDF` |
    | ABDO Hidden Markings | 2018 | 120 | `ABDO 2018 PDF` |
    - **승격 제외**: Grez Optic 4,344 · OptoGrid 182 · Clic-Optic 2,100 (2차 DB) → `카탈로그 확인 필요` 유지. 원본 병합본이 교차 확인으로 `verified:true` 가 된 Grez 22·OptoGrid 5 행도 **승격하지 않음**(출처 라벨이 키에 들어가 섞이지 않음)
    - 나머지 **10,509건**은 `카탈로그 확인 필요` — 검증 필터에 `공식 확인 611` / `카탈로그 확인 필요 10,509` 그대로 노출
  - **Varilux 2026 심볼 25컷**: `mark/varilux-symbols/*.png`(총 204KB) 추가, Varilux 20건 카드에 심볼 그림(비측/이측/단일 캡션) 표시. 상대 경로라 외부 요청 0건
  - **후속 개선 3건** (PR #29 검수 지적):
    1. **도형 패드 건수 ↔ 검색 범위 일치**: 패드 건수와 기호 검색이 같은 함수(`symHit`, 각인 필드 `mk+ns+tp+ax`)를 쓰고, 검색어가 기호뿐이면 각인 필드에서만 찾도록 분리 → 버튼 숫자 = 누른 뒤 결과 건수(9종 전부 일치). 건수는 지금 필터 조건 기준으로 다시 계산
    2. **각인 필드 일치 우선 정렬**: 점수 체계를 각인 코드 일치 120 / 각인 필드 포함 70 > 제품명 일치 50 > 제조사 일치 45 로 조정. 코드가 쉼표·슬래시로 쪼개진 `15/13`·`-DEG` 같은 각인도 각인 필드 전체에서 매칭 → `/` 500건·`-` 49건 모두 상위 24건이 실제 각인 포함 카드(이전에는 동점 알파벳순으로 밀림). 같은 등급 안에서 국내 유통 우선은 그대로
    3. **굴절률 1.50 / 1.53 분리**: `≤1.505 → 1.50` · `≤1.535 → 1.53` · `≤1.62 → 1.55~1.60` · `≤1.71 → 1.67` · `1.74+` — 1.53 칩 452건이 정확히 1.52~1.53만 포함
  - **카드 보강**: 출처 배지에 실제 자료명(`Clic-Optic`·`Grez Optic`·`EPIC 2020`·`Varilux 2026` 등) 표시, 이측 각인(`tx`)을 유형과 분리해 도식에 정확히 표시(이전에는 설계 유형이 이측 칸에 들어갈 수 있었음), 각인 없는 카드는 빈 `각인` 줄 숨김, 제조사 대소문자 표기 통일(칩 중복 제거)
  - **`sw.js` `v77 → v78`**: `./mark/varilux-symbols/*.png` 25컷 프리캐시 추가
- **변경 파일**: `mark/markings.js`(1.35MB), `mark/varilux-symbols/*.png`(신규 25장), `mark/index.html`, `sw.js`(v78), `AI/CHANGELOG.md`, `AI/MARK_COLLECTION.md`, `AI/CURRENT_TASK.md`
- **변경 이유**: `/mark/` 해외 자료가 Clic-Optic 900건뿐이어서 매장에서 만나는 해외 렌즈 각인을 못 찾는 경우가 많았고, PR #29 검수에서 도형 패드 건수·`/`·`-` 검색 정렬·1.53 굴절률 구간 문제가 지적됨
- **테스트 결과** (로컬 Playwright Chromium, `work/kkabi-mark-v2/verify.py`): **109검사 · 실패 0**
  | 항목 | 결과 |
  | --- | --- |
  | `/mark/` 390×844 · 1440×900 × KO/EN/中文 | 콘솔·페이지 오류 0, 가로 넘침 0px, 외부 요청 0건, 카드 24건, 언어 라벨·부제(11,120) 정상 |
  | 도형 패드 9종 | ○1 △2 □5 ◇0 ☆0 *1,087 +315 /500 -49 — 버튼 건수 = 결과 건수 전부 일치 |
  | `/`·`-` 검색 | 상위 24건 모두 각인 필드에 기호 포함(미포함 0) |
  | 1.53 칩 | 452건, 결과 굴절률 전부 1.50~1.535 |
  | Varilux 심볼 | `naturalWidth` 360·348 > 0, 상대 경로 `varilux-symbols/…`, 근거 배지 `Varilux 2026 PDF` |
  | 공식 확인 필터 | 611건, 카드 출처가 PDF 3종만, Grez·Clic 표본은 `공식 확인` 아님 |
  | 검색 응답 | 1회 9ms(11,120건 전수) |
  | 서비스워커 | `kkabi-office-v78` 등록, 프리캐시 Varilux PNG 25컷 + markings.js, 오프라인 재접속 카드 24건·넘침 0 |
  | `/fx/` 회귀 (390·1440 × 3언어) | 오류 0, 넘침 0, 탭 5개, `v75` 숨김 카드 6개 유지 |
  | 시크릿·개인정보 | 페이지·데이터에서 전화번호·메일·키 0건 |
- **주의사항**: `markings.js` 는 이제 `OPTICIAN_MARKINGS_KR`·`OPTICIAN_MARKINGS`·`OPTICIAN_MARKINGS_OFFICIAL` 세 전역을 씁니다. 승격 키는 `출처|제조사|제품명|비측각인` 4요소이고 출처가 키에 들어가므로 2차 DB 행이 공식 확인으로 섞이지 않습니다. 재생성 스크립트는 `work/kkabi-mark-v2/build_markings_v2.py`(국내 리터럴 무변경 재사용). 수집 원본과 한계는 `work/external-markings/README.md`(ABDO 스캔 12페이지 OCR 불가, EPIC 각인은 그림뿐 등) 참고

---

## 2026-12-16 (`/mark/` PR #32 — 제조사 정규화·복원 + ABDO 2020 편입 + 공식 확인 697건, `sw.js` v79)
- **날짜**: 2026-12-16
- **작업 내용** (까바 `@kkaba1` · PR 만 제출, `main` 직접 푸시·자동 merge 없음 · 브랜치 `feat/mark-normalize-official-pdfs`, 기준 `main` `6e47cea`):
  1. **제조사 미분류 99건 → 7건**
     - 원인은 둘: ① Grez Optic의 `IOT`(26)·`VSP`(23) 49건이 `brand_norm()`의 “4자 미만은 버린다” 규칙에 걸려 빈 값이 됨, ② EPIC 2020 색인(p4~9) 파서가 회사 열을 **고정 폭 `x0+128~235`**로 잘라 회사명이 잘리거나(`of America`·`Optical USA`·`Optical Products` …) 다음 줄로 넘어간 회사명이 떨어져 나감(50건)
     - ①은 규칙을 고쳐 원문 표기 그대로 살리고(→`IOT`·`VSP` 칩), ②는 `patch_epic_index.py`로 색인을 **머리글 `Company`·`Item` 좌표 기준**으로 다시 읽고 항목번호가 없는 줄은 위 항목의 이어짐으로 붙여 **493개 항목 전부의 제조사를 원문에서 다시 읽음**(빈 회사 8 → 정리 후 7행)
     - 남은 7행은 EPIC 색인 자체에 회사 칸이 빈 행(`AO b’Active`·`AO Force 55`·`AO Pro 15`·`AO Pro 16`·`TruVision`·`TruVision Omni`·`TruVision Technica`) — **값을 지어내지 않고** `제조사 미상` 칩(7건)으로 노출해 칩 합계 = 전체 건수가 되게 함
  2. **이름이 잘린 제조사 9종 38행 복원** — `of America` 9 · `Optical USA` 10 · `Optical` 3 · `Optics` 3 · `Global` 4 · `Optical Products` 6 · `Optical Industries` 1 · `Optical Canada` 1 · `Dynamics Lab/Optical` 1 → 원래 제조사(ESSILOR·NIKON·SEIKO·PFO Global 등)로 복원. EPIC 제품명에 붙어 있던 회사명 접두사도 함께 정리(`Essilor of America  Definity` → `Definity`)
  3. **동일 제조사 중복 표기 18묶음 5,353행 정규화** — 법인 접미사(`Inc.`·`Ltd.`·`LLC`·`Company`) 제거 + 별칭표. 예: `Rite-Style Optical Company Inc`/`…, Inc.`/`Rite-Style Optical` → `Rite-Style Optical`, `Robertson Optical Laboratories, Inc.`/`Robertson Optical` → `Robertson Optical Laboratories`, `KBco Inc`/`KBco, Inc.` → `KBco`, `FEA Industries, Inc.` → `FEA Industries`, `Carl Zeiss` ↔ `CARL ZEISS`, `Novacel` ↔ `NOVACEL`, `Hoya Vision Care - Dallas` → `HOYA`, `Informance par Rodenstock`/`L Rodenstock Canada` → `RODENSTOCK`. 해외 제조사 표기 **96 → 74종**
  4. **국내·해외 같은 제조사 짝 9쌍** — 니콘/NIKON · 호야/HOYA · 에실로/ESSILOR · 로덴스톡/RODENSTOCK · 세이코/SEIKO · 펜탁스/PENTAX · 토카이/TOKAI · 소모/SOMO OPTICAL · 자이스/CARL ZEISS(같은 회사명이라 함께 묶음). 데이터 값은 원문(한글) 그대로 두고 **화면에서만** `니콘 · NIKON` 한 칩으로 묶으며, **어느 표기로 검색해도 상대편 자료까지** 찾습니다(예: 국내 자료를 `NIKON`으로 102건, 해외 자료를 `호야`로 1,136건)
  5. **ABDO 2020 신규 편입 — 공식 확인 +156건**
     - `New-2020-Engravings-April.pdf`(ABDO, 2020-04, 38쪽) 내려받아 텍스트층이 있는 **Zeiss 표(p36~38) 158행**을 좌표 기반으로 추출(`parse_abdo2020.py`) → 제품명·굴절률·비측각인 그대로 반영, 중복 접기 후 **156행**이 남아 111행 단독 + 45행은 ABDO 2018과 교차 출처로 승격
     - 같은 PDF의 Hoya·Nikon·Rodenstock·Seiko·Shamir·Jai Kudo·CZV·Signet Armorlite 표는 **페이지가 이미지뿐이라 OCR 없이 추출 불가** — `AI/MARK_COLLECTION.md`에 한계로 기록(ABDO 2018과 같은 사정)
     - Essilor p5~10은 디자인별 'NASAL ENGRAVINGS'가 심볼 그림이라 코드 문자가 없어 승격하지 않음
  6. **Rodenstock 2026 Tips & Technology 대조 — 구조 검증만, 승격 0**
     - §7.5(7-30~7-32): 기능 각인 = 기본곡선 2자리 + 굴절률 + 제품별 주문코드 3자리. 제품별 각인표는 PDF에 없음
     - Rodenstock 1,155행 중 **1,075행이 구조와 일치**(예 `65 60` ↔ 1.60), 형식 다른 40행·빈 각인 33행·굴절률 불일치 5행은 매장 확인 대상으로 기록. **PDF에 제품별 코드가 없으므로 2차 DB 행을 승격하지 않았습니다**
  7. **TVC Guidelines v2.0 / Lens Description Standard v2.3 확인** — 누진 영구 각인 기준(34mm ±0.5mm 정렬 각인·이측 ADD·비측 제조사 표시·30mm 배제 영역)과 PRP/LRP 용어를 `AI/MARK_COLLECTION.md` §5.1에 정리. 배치·용어 기준일 뿐 제품별 각인표가 아니므로 이것만으로는 승격하지 않음
  8. **디오안경렌즈 각인 찾기 대조** — 공개 페이지가 쓰는 `data.xlsx`(256행)와 국내 `디오` 124행 대조 → **106행 코드 확인**, 공식 표에 없는 18행(WISEN 6코드), 굴절률 충돌 4행(`OPTIMA 1.50` `DOM` ↔ 공식 `DIO Optima 1.60`)을 결과 JSON으로 기록
  9. **화면 — 도형 패드 숫자를 검색어 결과와의 교집합으로** — `shapeCount()`가 현재 검색어+필터 결과 안에서 세고, 검색어가 바뀔 때마다 패드를 다시 그림. 기호 토큰은 검색어에 섞여 있어도 각인 필드(`markHay`)에서만 찾아 **버튼 숫자 = 누른 뒤 결과 건수**(검색어별 9종 전부 일치 검증)
  10. **문서 오타** `어걋나지` → `어긋나지` 수정, 화면 수치를 데이터에서 계산하도록 바꿔 하드코딩 제거(부제·데이터 주석·근거 문구)
- **데이터 변화**: 총 **11,120 → 11,114건**(국내 3,883 그대로 + 해외 7,237 → 7,231) · 제조사 칩 **84개**(+`제조사 미상` 7건) · `공식 확인` **611 → 697건**(Varilux 20 · EPIC 465 · ABDO 2020 156 · ABDO 2018 56) · `카탈로그 확인 필요` 10,417건
  - 총계가 6건 줄어든 것은 ABDO 2020 156행을 넣으면서 **같은 제품을 여러 자료가 각각 갖고 있던 162행**(ABDO 2018 64 · OptoGrid 92 · EPIC 6)이 `src` 교차 출처로 합쳐졌기 때문입니다(각인·굴절률·제조사 값이 모두 같은 행만 합침)
  - **국내 3,883건 리터럴은 바이트 그대로**(SHA-256 `e6370f53…` 동일) · Clic-Optic은 v78의 **2,100건 기준**(추가 수집분 5,137건은 이 PR 범위 밖)
- **변경 파일**: `mark/markings.js`(1.35MB), `mark/index.html`, `sw.js`(v79), `AI/MARK_COLLECTION.md`, `AI/CHANGELOG.md`, `AI/CURRENT_TASK.md`, `AI/MASTER.md`(`/mark/` 건수 표기)
- **변경 이유**: 매장에서 “제조사가 비어 있는 카드”·“잘린 회사명”·“같은 회사가 두 칩으로 갈라짐”이 보였고, ABDO 2020 공개 PDF로 Zeiss 각인을 더 확인할 수 있었으며, 검색어를 넣으면 도형 패드 숫자와 결과 건수가 어긋나 보였음
- **테스트 결과** (로컬 Playwright Chromium, `work/kkabi-mark-v3/verify.py`): **66검사 · 실패 0**
  | 항목 | 결과 |
  | --- | --- |
  | `/mark/` 390×844 · 1440×900 × KO/EN/中文 | 콘솔·페이지 오류 0, 가로 넘침 0px, 외부 요청 0건, 카드 24건, 자리표시자(`{total}` 등) 남김 없음 |
  | 화면 숫자 | 부제 11,114건 · 국내/해외 3,883+7,231 · 공식 확인 697 / 확인 필요 10,417 · 근거 문구에 ABDO 2020 PDF 156 |
  | 도형 패드 9종 | 검색어 없음/`P`/`1.60`/`니콘` 네 조건 모두 버튼 숫자 = 누른 뒤 결과 건수 |
  | 제조사 짝 9쌍 | 국내 자료를 영문 이름으로, 해외 자료를 한글 이름으로 정확히 찾음(호야 110/1,136 · 에실로 220/592 · 로덴스톡 298/1,154 · 세이코 124/414 · 펜탁스 241/181 · 토카이 190/200 · 소모 240/4 · 니콘 102/426), `니콘·NIKON` 칩 하나 |
  | 제조사 미상 | 칩 7건, 필터 7건 |
  | 공식 확인 필터 | 697건, 배지 표시, `I274` 카드에 `ABDO 2020 PDF` 근거 |
  | 회귀 검색 | `P` 7,843 · `DEM50` 3 · `65 60` 870 · `니콘` 528 · `*` 1,087 — 모두 정상 |
  | 스크린샷 | `work/kkabi-mark-v3-shots/mark-v79-{mobile-390,mobile-pad,desktop-1440}.png` |
- **주의사항**: ① 이 PR은 **PR 제출까지만**이며 병합·배포는 까비·주민균 몫입니다. ② Clic-Optic 추가 수집분 5,137건은 다음 PR 대상입니다(현 기준 `work/kkabi-mark-v2/markings.v78.js`의 2,100건). ③ ABDO 2020 이미지 페이지(7개 제조사)는 OCR 도입 전까지 승격 불가입니다. ④ Rodenstock 2026은 제품별 각인표가 없어 구조 검증만 했습니다 — 제품별 주문코드 표(카탈로그·가격표)를 확보하면 그때 승격합니다

---
- **날짜**: 2026-12-15
- **작업 내용**: `/mark/` 데이터를 까비·까바·Muse·키링·사용자가 함께 수집·검증하기 위한 공통 기준 문서를 추가
  - 목적·현재 상태(국내 3,883 + 해외 900 = 4,783건, 30개 제조사, `공식 확인` 0건)
  - 역할 분담(사용자 실물 자료 · 까바 해외 공개 자료·기능 PR · 까비 국내 정규화·병합·배포 · Muse 도식·스키마 검수 · 키링 매장 실무 검수)
  - 수집 우선순위(케미·한미·대명·에실로·자이스·호야·니콘·토카이·세이코 + 해외 공개 자료)와 유통 브랜드 ↔ 제조사 대조표 필요성
  - 실제 코드 기준 데이터 스키마(`OPTICIAN_MARKINGS_KR` 6열 / `OPTICIAN_MARKINGS` 객체 / `makeItem()` 파생 필드)
  - 검증 상태 승격 절차(`OFFICIAL_VERIFIED`, `vkey = 출처|제조사|제품명|각인`)와 추측 데이터 금지 원칙
  - 알려진 개선 후보(굴절률 1.53 구간 분리, 후보 비교 화면)와 작업 흐름·PR 체크리스트
- **변경 파일**: `AI/MARK_COLLECTION.md`(신규), `AI/CHANGELOG.md`
- **변경 이유**: 4,783건 중 공식 카탈로그 대조 0건 상태를 여러 작업자가 같은 기준으로 나눠 진행할 수 있게 하기 위해
- **테스트 결과**: 문서만 추가 — HTML/CSS/JS/에셋·데이터 무변경(기존 `/mark/` 동작 그대로), 링크·경로 확인
- **주의사항**: 코드·에셋 변경이 아니므로 `sw.js` 캐시 버전(`v77`)은 올리지 않았습니다. 문서의 데이터 스키마·건수는 `mark/index.html`·`mark/markings.js`(v77)와 대조해 적었으니, 데이터를 갱신하면 이 문서의 수치도 함께 고칩니다.

---

## 2026-12-15 (`/mark/` 누진 마크 검색기 신규 — 카메라 확대경·각인 도식·4,783건 검색, `sw.js` v77)
- **날짜**: 2026-12-15
- **작업 내용** (까바 `@kkaba1`, 노션 안건 3 `누진마크검색기제작` 확정 사양 · PR 만 제출):
  - **신규 페이지 `/mark/`**: `mark/index.html`(단일 파일, 무빌드·외부 라이브러리 0) + `mark/markings.js`(브라우저 로컬 데이터)
  - **고대비 카메라 확대경**(상단 접기/펼치기): `getUserMedia({video:{facingMode:{ideal:'environment'}}})` 후면 카메라 → 고대비(흑백+contrast 1.9)·색반전·십자/원 조준선·줌 슬라이더(기기 `zoom` 능력이 있으면 `applyConstraints`, 없으면 CSS `scale`)·플래시(토치, 능력 없으면 `disabled`). 영상은 기기 안에서만 처리하고 전송·저장하지 않음. 접기·`pagehide`·`beforeunload`·백그라운드 전환에서 `track.stop()`
  - **폴백 3종**: 카메라 API 없음(PC)·HTTPS 아님·권한 거부·장치 없음 — 각각 다른 안내를 띄우고 하단 검색은 그대로 동작. `enumerateDevices()`에 `videoinput`이 없으면 첫 화면부터 ‘카메라 미연결 — 아래 도형·문자 검색’ 안내
  - **도형 원탭 패드** `○ △ □ ◇ ☆ * + / -`: 누르면 검색창에 들어가 즉시 검색. 버튼마다 그 기호가 든 항목 수를 표시하고, 자료에 없는 기호(○△□◇☆)는 흐리게 + `0` — 자료에 없는 것을 있는 것처럼 보이지 않게 함
  - **검색**: 다중어 AND, 기호 정규화(전각→반각, `◯〇●→○`, `▲▽→△`, `■→□`, `★→☆`, `✱✳→*`, `－–—→−`, 도형 이름말 ‘원·동그라미·세모·네모·별’도 매칭), **국내 유통 우선 정렬**(점수 → 출처 → 제조사 → 제품명), 페이지당 24건 + 더 보기, 빈 결과 안내 + 조건 초기화, 입력창 16px
  - **필터**(접힌 `details` 안, 적용 개수 배지): 출처(국내/해외)·제조사(30개, 알파벳순 + 더 보기)·굴절률(1.50/1.55~1.60/1.67/1.74+/미기재)·MFH(14 이하/15~18/19 이상/미기재)·검증 상태
  - **결과 카드**: 비측·피팅 크로스(+)·이측 **SVG 각인 도식**(코드·라벨·‘실제 크기 아님’ 표기) + 피팅 크로스·누진대 길이·MFH·굴절률·재질·유형·소비자가(국내)·각인 코드 + 마킹 텍스트 복사. 값이 없는 항목은 `미기재`
  - **검증 배지 구분**: 제조사 공식 카탈로그 대조를 마친 항목은 아직 없으므로 **전 카드가 `카탈로그 확인 필요`**(공식 확인 0건) — 국내 3,883건에만 `국내 유통 · 원문 대조` 보조 배지. 검증 상태 필터에 `공식 확인 0` / `카탈로그 확인 필요 4,783`을 그대로 노출
  - **KO/EN/中文** 토글(라벨·안내·헤더·배지·스펙 이름), 선택 언어 `localStorage: mark_lang`
  - **`/fx/` 연결**: 헤더에 `🔍 마크검색` 숏컷(`#mkShortcut` → `../mark/`, KO/EN/中文), `/mark/` 헤더에 `🧮 까비계산기`(`../fx/`). `/fx/` 5탭·`v75` 숨김 카드 6개·하단 요약 바 무변경
  - **`sw.js` `v76 → v77`**: `./mark/`·`./mark/index.html`·`./mark/markings.js` 프리캐시 + `/mark/` 오프라인 폴백
- **변경 파일**: `mark/index.html`(신규), `mark/markings.js`(신규, 270KB), `fx/index.html`(헤더 숏컷 + `shortcutMk` 3언어), `sw.js`(v77), `AI/CURRENT_TASK.md`, `AI/CHANGELOG.md`, `AI/TECHNICAL.md`, `AI/MASTER.md`, `AI/UX.md`
- **변경 이유**: 매장에서 손님이 가져온 렌즈의 비측 각인만으로 제품을 찾아야 하는데, `/fx/` 견적 탭의 마킹 검색은 스크롤이 길고 카메라·도식이 없었다. 노션 안건 3 확정 사양
- **데이터**: 국내 3,883건은 2026-12-15 재수신 엑셀 `누진마크 전체`(6열: 제조사·제품명·굴절률·소비자가·누진대·누진마크)에서 생성, 기존 `option-pro/markings-v2.js` 와 전수 대조해 **차이 33행 = `누진대` 빈칸→`-`** 뿐. 엑셀에 별도 MFH·피팅 크로스·도식·비고 열은 **없음**(21개 제조사 시트 합계 3,883행 동일). 해외 900건은 Clic-Optic 수집분 그대로 → 총 **4,783건·30개 제조사**
- **테스트 결과** (로컬 Playwright Chromium, `work/kkabi-mark-shots/verify.py`·`verify_extra.py`): `/mark/` 390×844·1440×900 × KO/EN/中文 — 콘솔·페이지 오류 0, 가로 넘침 0px, 외부 요청 0건, 카드 24건+SVG 24/24, 입력창 16px, 폴백 안내 노출 / 기능 — 도형 입력·정규화(✱=*)·다중어 AND·제조사/굴절률/MFH/출처/검증 필터·빈 결과 초기화·더 보기(24→48)·복사(클립보드+토스트)·빈 결과 문구 / 카메라 — 스텁 스트림으로 고대비·색반전 필터, 줌 `applyConstraints`, 토치, 접기 시 `track.stop()`, 권한 거부·API 없음 폴백 / `/fx/` 390·1440 × 3언어 — 5탭·숨김 카드 6개·넘침 0·오류 0, `/fx/`↔`/mark/` 왕복. **실패 0**
- **주의사항**: 새 저장 키는 `mark_lang` 하나. `mark/markings.js` 는 `window.OPTICIAN_MARKINGS_KR`(국내)·`window.OPTICIAN_MARKINGS`(해외) 두 전역을 그대로 쓴다 — 데이터를 갱신할 때는 엑셀 6열을 그대로 옮기고 `-`(누진대 없음) 표기를 지우지 않는다. 공식 카탈로그 대조를 마친 항목이 생기면 `mark/index.html` 의 `OFFICIAL_VERIFIED` 에 키를 넣어 배지를 `공식 확인`으로 바꾼다. `smartweb.eyeyes.com` 카탈로그는 403.14/404/HTTPS 미응답으로 접근 불가(추측 데이터를 넣지 않았다)

---

## 2026-12-15 (/fx/ P0 3건 — 단초점 왕복 숏컷·입력값 URL 유지·하단 고정 견적 요약 바, `sw.js` v76)
- **날짜**: 2026-12-15
- **작업 내용** (까바 `@kkaba1`, 노션 안건 1 `개선사항확인` P0 · `narcion-spec/option-pro` `/single-vision/` 과 같은 규격으로 동시 구현):
  - **상호 왕복 숏컷**: 헤더 `#svShortcut`(`👓 단초점 렌즈`) `href` 를 상태가 바뀔 때마다 `https://narcion-spec.github.io/option-pro/single-vision/?sph=…&cyl=…&axis=…&add=…&pd=…&frame=…&lang=…` 로 갱신 — 우클릭·새 탭 열기도 같은 값을 따라간다. 라벨은 KO/EN/中文(`shortcutSv`)
  - **입력값 유지(URL 쿼리)**: `fxApplyShareQuery()` 가 `sph`(-15~8·0.25) · `cyl`(-6~0·0.25) · `axis`(0~180·5) · `add`(0~3.5·0.25) · `pd`(50~76·0.5) · `frame`(38~64·0.5, `a`/`frameA` 별칭) 을 `fx_thk_state` 한 벌에 복원하고 `thkRender()` 로 두께·커브·도수모드·설계 탭을 즉시 다시 그린다. `add` 가 0.75~3 이면 견적 탭 `lensSel.add` 도 같이. 숫자가 아니면 무시, 범위를 벗어나면 슬라이더 범위로 클램프(개인정보 없이 광학 수치·언어 코드만)
  - **하단 고정 견적 요약 바** `#quoteBar`: 렌즈 견적 탭에서 GRADE 를 고른 뒤 견적 영역(`#lensQuoteBox`)이 화면에 온전히 보이지 않을 때만 `position: fixed` 로 하단에 뜬다. 왼쪽에 `견적 요약` + `lensSummary`(브랜드·굴절률·GRADE·옵션), 오른쪽에 `lensTotal` 과 같은 계산의 합계. 누르면 견적 영역으로 부드럽게 스크롤(`prefers-reduced-motion` 이면 즉시) + 1.1s 테두리 강조
  - 하단 여백: `body.qbar-on` 일 때 `padding-bottom: 116px`(+safe-area), 펜 메모 버튼 `bottom: 100px`, 토스트 `bottom: 122px` — 본문 끝·플로팅 버튼이 바에 가리지 않는다. KO/EN/中文 문구(`qbLabel`·`qbJumpAria`)
  - `sw.js` 캐시 `v75 → v76`
- **변경 파일**: `fx/index.html`(style·i18n·`#lensQuoteBox` id·`#quoteBar` 마크업·JS 3블록), `sw.js`(v76), `AI/CHANGELOG.md`, `AI/CURRENT_TASK.md`
- **변경 이유**: 매장에서 단초점 렌즈 안내와 계산기를 오갈 때 도수를 다시 입력해야 했고, 견적 탭에서 아래 카드를 보는 동안 합계가 화면 밖으로 사라졌다. 노션 안건 1 의 P0 3건
- **테스트 결과**: 로컬 Playwright — `/fx/` ↔ `/single-vision/` 왕복(값·언어), 복원 후 두께·설계·도수모드·견적 값 일치, 비정상 파라미터(문자·범위 밖·음수) 클램프, 요약 바 표시/숨김·값 동기화·클릭 스크롤, 390×844·1440×900 KO/EN/中文 콘솔 오류 0·가로 넘침 0px, `v75` 숨김 카드 6개 유지 — 상세 수치는 PR 본문
- **주의사항**: 새 `localStorage` 키는 없다(기존 `fx_thk_state`·`lens_sel` 그대로). `frame` 은 `a`(테 가로)와 같은 값 — 두께·설계 탭의 테(A)와 견적 탭의 `lensExtra`(안경테 추가 금액)는 다른 값이므로 섞지 않는다

---

## 2026-12-13 (/fx/ 실사화 — 코팅 물방울 장면·설계 눈 사진, sw v71)
- **날짜**: 2026-12-13
- **작업 내용** (까비, 요청 "안경렌즈 상담가이드의 그림들 보고 우리꺼에서 적용해서 실사화" · 옵션프로 `narcion-spec/option-pro/single-vision/` 대조):
  - **코팅 비교 💧 물방울 탭**: 전용 사진이 없어 남색 그라데이션 원 + SVG 물방울만 보이던 장면을 **실사 사진 4장**으로 교체. 장면 배경 `fx/assets/coat-water.webp`(16:9) + 단계별 원 안 사진 `coat-water-spread.webp`(일반 · 넓게 퍼짐·자국) / `coat-water-bead.webp`(초발수 · 둥글게 맺힘) / `coat-water-mid.webp`(고강도 · 보통 맺힘)
  - CSS: 물방울 장면에서 `.ccp-bgs`·`.ccp-scene` 사진을 숨기던 규칙 삭제, SVG 물방울 레이어 `opacity 0`, 장면 필터 `brightness(1.04) saturate(1.02)`. 그라데이션은 사진 로딩 전 폴백으로만 유지
  - JS: `COAT_IMGS.water` 추가, `COAT_WATER_IMGS`·`coatPreloadWater()`(코팅 카드를 열거나 물방울 탭을 처음 고를 때만 3장 선로드), `coatApplyScene()`이 `data-tier`별 `src` 교체·다른 장면 복귀 시 원복
  - **설계 비교 '눈 크기'**: `fx/assets/eye-lens.webp`를 640×640 늘린 크롭 → **860×860 정면 실사 인물**(무안경 유지)로 교체 — 원 안에서 눈이 중앙, 피부 질감 유지
  - 프롬프트 설계서 `work/fx-realization/kling-prompts.md`(원인 분석·대상 선정·영문 프롬프트·기각 사유) 작성
  - `sw.js` 캐시 `v70 → v71`, 새 자산 4종 프리캐시 추가
- **변경 파일**: `fx/index.html`, `fx/assets/coat-water.webp`·`coat-water-spread.webp`·`coat-water-bead.webp`·`coat-water-mid.webp`(신규), `fx/assets/eye-lens.webp`(교체), `sw.js`(v71), `AI/CHANGELOG.md`, `AI/MASTER.md`
- **변경 이유**: 코팅 비교 카드에서 야간·스크래치·지문은 실사 장면인데 물방울만 CG 도형이라 손님께 "실제 렌즈 표면"으로 읽히지 않았다. 코팅 단계별로 물이 맺히는 모양이 다른데 사진 한 장으로는 표현할 수 없어 단계별 3장으로 나눴다
- **테스트 결과** (로컬 Playwright): 1280×800·390×844 × KO/EN/中文 **콘솔·페이지 오류 0, 가로 넘침 0px**, 5탭 정상. 물방울 탭에서 3원이 `coat-water-spread/bead/mid`(`naturalWidth 1100`)로 뜨고 야간·스크래치로 돌아가면 `coat-night/scratch`로 복원, 배경 `coat-water.webp`(1536) 로드, **크게 보기 모달 열림/닫힘 정상**, 설계 눈 원 3개 `eye-lens.webp`(860) 로드. 검증 스크립트 `work/fx-realization/verify.py`
- **주의사항**: 물방울 단계별 사진은 3원이 모두 같은 렌즈를 찍은 것처럼 보이게 같은 문장 구조로 생성했다(수조·광원 동일). SVG 물방울 레이어(`coatWaterMarks`)는 다른 장면용 코드로 남아 있고 물방울 장면에서만 `opacity 0`이다 — 지우지 말고 사진 교체 시에만 다시 켠다

---

## 2026-12-13 (/fx/ Task D — 설계·수치 일관성: 공통 처방·두께 라벨 분리·768 두 칸, PR #25)
- **날짜**: 2026-12-13
- **작업 내용** (까바 PR #25 `5f71f52` → `main` 병합 `653986a`, 까비 검수·문서·배포):
  - **P1-3 도수 연동**: 설계 탭이 두께 카드·도수 모드와 **같은 처방 한 벌(`fx_thk_state`)** 을 읽고 씀. 설계에서 Sph·Cyl·Axis·Add·테(A)·DBL·PD·굴절률·BC를 움직이면 두 화면이 같은 프레임(rAF 1회)에 갱신되고, 두께 카드·도수 모드·커브 카드에서 바꾼 값도 설계 탭에 그대로 이어짐(`thkRxLock`으로 도수 모드 애니메이션 보존). 기존 `fx_design_state`는 두께 카드 저장값이 없을 때 1회 이전하는 마이그레이션 전용
  - **P1-4 768 태블릿**: 720px부터 `.dsn-layout` 두 칸 — 무대는 왼쪽 칸을 채우고 높이 `clamp(300px, 40vh, 420px)`, 오른쪽 칸 수치 카드는 2열, 화면 순서는 넓은 화면과 같게(수치 → 계산 단계 → 슬라이더). 520~719 한 칸 구간은 무대 520·높이 `clamp(320px, 56vw, 420px)`
  - **P1-5 기본 처방·단위 통일**: 세 화면 공통 **1.56 중굴절 / Sph −10.00 / Cyl 0 / Add +2.00 / 테(A) 50 / DBL 18 / PD 64 / BC 자동 0.50**. Add는 가장자리 두께에 더하지 않고 설계 보정으로만, mm·D 표기는 `unitSpace()` 규칙(ko 붙여쓰기 / en·中文 띄어쓰기), 테(A) 슬라이더 step 0.5
  - **두께 라벨 분리**: 두께 비교 탭 `1.56 중굴절 · 예상 가장자리 두께 7.6mm` / 설계 탭 `기본 예상 두께 7.6mm + 설계 보정 +0.7mm = 설계 기준 두께 8.3mm` + 「설계 기준 두께는 설계 보정값을 반영한 참고값입니다」 안내. 설계 수치 카드명 `가장자리 두께` → **`설계 기준 두께`**(≈8.3mm)
  - **DBL UX**: DBL 행 안에 편심 실시간 표시(`편심 2.0`), 수치 카드 아래 계산식 `편심 = (A 50 + DBL 18 − PD 64) ÷ 2 = 2.0mm`, 모든 슬라이더 `aria-valuetext`에 단위(DBL은 편심까지), BC를 직접 만지면 자동 권장 해제
  - `sw.js` 캐시 `v68 → v69`
- **변경 파일**: `fx/index.html`, `sw.js`(v69), `AI/CURRENT_TASK.md`, `AI/UX.md`, `AI/TECHNICAL.md`, `AI/CHANGELOG.md` (`dinner/`·`/lens/` 무변경)
- **변경 이유**: 매장에서 설계 탭에서 맞춘 도수가 두께 비교·도수 모드에 반영되지 않아 손님께 화면마다 다른 숫자를 보여 주던 문제(P1-3)와, 768 태블릿에서 무대 정사각 여백 때문에 슬라이더가 화면 밖으로 밀리던 문제(P1-4), 세 화면의 기본 처방·단위·Add 의미가 달라 같은 처방도 두께가 달라지던 문제(P1-5)를 정리
- **테스트 결과** (까비 검수, 로컬 Playwright): 24조합(1440×900·768×1024·390×844·320×700 × KO/EN/中文 × 라이트/다크) **콘솔·페이지 오류 0, 가로 넘침 0px**, 5탭 정상. 기본 상태 두께 탭 7.6mm = 설계 기본 7.6mm + 보정 0.7mm = 설계 기준 8.3mm(도수 모드 가장자리 7.6mm 동일), 양방향 동기화(설계 Sph −6 → 두께·도수 −6 / 두께 카드 −3 → 설계 −3 / 도수 모드 +2 → 설계 +2), DBL 24→편심 5.0 · DBL 14/PD 76→−6.0 · 새로고침 후 처방 유지, 768 두 칸(무대 356.7px·svg 409.6px·슬라이더 첫 줄 y=589.7), i18n 키 집합 3언어 일치·신규 키 7종 3언어 존재, 저장 키 이름·스키마 불변·신규 키 없음. 회귀: P0 스위트 95검사 중 93 통과(실패 2건은 캐시 `v67` 문자열을 기대한 낡은 검사 — 실제 `v69`), Task C 스위트 79검사 **0 실패**(430 이하 탭 44px·320 EN 넘침 0·한미 표 안내 유지)
- **주의사항**: **320px EN/中文**(360px 中文 포함)에서 수치 카드 값 `−10.00 D` 3px·`设计基准厚度` 라벨 14px(360px 4px)·EN 계산 단계 라벨 `Design correction` 5px가 말줄임 — 375px 이상은 0. EN/中文 단면 툴팁이 `edge 8.3mm`로 단위 앞 띄어쓰기 없음(기존 템플릿). 두 건 모두 까바 후속 소PR로 넘김. `AI/` 문서만 바뀐 커밋이라 캐시 버전은 v69 유지

---

## 2026-12-13 (/fx/ Task C — 모바일 손·눈: 탭바·320 넘침·표 스크롤)
- **날짜**: 2026-12-13
- **작업 내용**:
  - **P1-1** 430px 이하 탭바: 높이 **27.5px → 44px**(`min-height`), 글자 **9.9px → 11px**, 비활성 탭 `--text-sub`(#6b7280) → **#4b5563**(다크 #cbd5e1)로 대비 **4.39:1 → 7:1** 수준. 320에서 긴 한글 라벨은 두 줄로 자연스럽게 접힘(잘림 0), 5탭 한 줄 유지
  - **P1-6** 320 EN 통화 선택창 **8px 넘침** 해소 — `.currency-select{max-width:min(220px,100%); min-width:0}` + `.select-wrap{min-width:0;max-width:100%}` + `.box-top{flex-wrap:wrap;min-width:0}`
  - **P1-7** 한미 5등급 표가 390에서도 32px 스크롤되던 문제 — 표가 넘칠 때만 `.is-scrollable`(오른쪽 inset 그림자)과 **「↔ 옆으로 넘겨 보세요」** 안내를 표 **위**에 붙이는 `markScrollTables()` 추가(넘치지 않으면 안내 없음, 언어 전환 시 문구 갱신)
  - 가격셀(`.price-cell`) 터치 영역 `min-height:44px`
  - 환율 기준 시각 표기를 `12.13 11:59` 형태로 통일(`fmtRateDate`) — 로케일별 `12. 13. 오전 …` 문구 제거
  - `sw.js` 캐시 `v67 → v68`
- **변경 파일**: `fx/index.html`, `sw.js`(v68), `AI/CURRENT_TASK.md`, `AI/DESIGN.md`, `AI/UX.md`, `AI/CHANGELOG.md`
- **변경 이유**: 매장에서 한 손으로 탭을 누를 수 있게 하고(P1-1), 320px 영문 폰에서 가로 스크롤이 생기지 않게 하고(P1-6), 한미 표가 잘려 보여도 넘길 수 있다는 것을 알 수 있게(P1-7)
- **테스트 결과**: 로컬 Playwright — 5뷰포트(1440/768/430/390/320)×3언어 **콘솔·페이지 오류 0, 가로 넘침 0**(320 EN 8px → 0), 430 이하 탭 높이 **44px**·글자 **11px**·대비 7:1, 가격셀 44px, 한미 표 390/320에서 안내문·그림자 노출, 오프라인 `/fx/`·`/fx/index.html` 재확인(SW v68·5탭·이미지 깨짐 0), P0 회귀(견적 환산 KRW→USD, 계산기 %) 통과
- **주의사항**: 좌·우 비교 모달 하단 안내문(P1-8)과 이미지 지연 로딩·확대 허용(P1-9)은 이번 커밋에 포함하지 않음 — Sprint 3·4에서 처리

---
- **날짜**: 2026-12-13
- **작업 내용**:
  - **P0-1** 「견적 → 환율 계산기에 적용」이 `KRW → KRW`(200,000 = 200,000)로 끝나던 문제 수정 — 적용 시 받는 통화가 `KRW`면 마지막 외화(`fx_to_foreign`, 기본 `USD`)로 자동 전환하고, 토스트에 `200,000원 → 141.29 USD`처럼 환산 결과를 표시. 계산기 「적용」 버튼에도 같은 `separateCurrencies()` 가드를 넣어 같은 통화 1:1 계산을 막음
  - **P0-2** 계산기 `%` 의미 수정 — `+`/`−` 뒤 `%`는 직전 피연산자 기준(`200+10%`=220, `200000-10%`=180000), `×`/`÷` 뒤 `%`는 `÷100` 유지(`200000×10%`=20000, `200000÷10%`=2000000). `0`에서 `%`, 연속 `%%`, 소수점+`%`, `AC` 직후 `%`, 괄호·단항 마이너스도 NaN 없이 동작
  - **P0-3** 환율 상태를 **LIVE / CACHED / UNAVAILABLE** 3분류로 나눔 — ① `CACHED`: 노란 배너에 저장 시각(`저장된 환율(12.13 09:00)로 계산 중`)과 `[다시 시도]`, ② `UNAVAILABLE`: 빨간 배너 + `[다시 시도]` + 결과·다중통화·환율 pill을 `—`/`환율 없음`으로 잠그고 견적 환산 적용 버튼 `disabled`, ③ 200 응답이라도 JSON 파손, `KRW`/`USD` 값 `null`·`0`·음수·NaN, 8초 타임아웃은 전부 실패로 처리. 하드코딩 1,415원은 `FALLBACK_RATES`로 이름만 남기고 이 값으로 조용히 환산하지 않음
  - **P0-4 (Task B)** `/fx/` 단독 오프라인·홈화면 설치 — `fx/manifest.webmanifest` 신규(`start_url: "./"`, `scope: "/kkabi-office/fx/"`, `name: "까비 렌즈 도구"`, `short_name: "렌즈도구"`, 기존 아이콘 재사용), `fx/index.html` `<head>`에 manifest·apple-touch-icon 링크, `../sw.js` 서비스워커 등록 추가. `sw.js`는 `ASSETS`에 `/fx/manifest.webmanifest` 추가하고 캐시 `v66 → v67`
  - `AI/` 5종 문서에 `work/fx-review/fx-review.md` §4.4 반영(Sprint 1~2 완료 기록)
- **변경 파일**: `fx/index.html`, `fx/manifest.webmanifest`(신규), `sw.js`(v67), `AI/CURRENT_TASK.md`, `AI/UX.md`, `AI/TECHNICAL.md`, `AI/DESIGN.md`, `AI/CHANGELOG.md`
- **변경 이유**: 매장에서 손님 앞에 띄웠을 때 틀린 숫자·의미 없는 값이 나오지 않게 하고(P0-1~3), Wi-Fi가 약한 매장에서 `/fx/`를 바로 열어도 새로고침에 화면이 살아 있게 하기 위해(P0-4)
- **테스트 결과**: 로컬(http/https) Playwright **91검사 중 89 통과** — 견적 200,000원 적용 → `KRW→USD 141.29`(토스트 `200,000원 → 141.29 USD로 환산했어요`, 새로고침 후 유지), 계산기 15케이스(`200+10%`=220 · `200000±10%`=220000/180000 · `200000×10%`=20000 · `200000÷10%`=2000000 · `1÷3`=0.33333333 · `(1+2)*3`=9 · `12.5%`=0.125 · `50%%`=0.5 · 단독 `%`·`1/0` 가드), API 차단 시 오류 배너·재시도·잠금, 캐시만 있을 때 시각 배너·정상 계산, 200+깨진 JSON/`null`/`0`/음수 4종 전부 잠금, 재시도 후 LIVE 복귀. 오프라인은 `/fx/`와 `/fx/index.html` 직접 진입 각각 SW `kkabi-office-v67`·5탭·이미지 33장 깨짐 0. 4뷰포트×3언어 콘솔 오류 0. 남은 2건은 **기존 결함**(320px EN 통화 선택창 8px 넘침, `fx-review.md` P1-6·Task C)
- **주의사항**: `sw.js` v67. `fx_to_foreign` 키가 새로 추가됐고 기존 `fx_*` 키 이름·스키마는 그대로. 320 EN 넘침·탭바 터치 27.5px·모달 하단 잘림은 Task C(모바일 CSS)에서 이어서 처리

---
- **날짜**: 2026-12-13
- **작업 내용**:
  - **D6** 통계에 4번째 칸 **조퇴·반차 N명** 추가(모바일 2×2). `early`(조퇴·오전반차·오후반차·반차)만 식사에서 빼는 **[조퇴자 한 번에 빼기]** 버튼과 안내 바 추가 — `7:30`(조기 출근)은 제외 대상에서 빼고 배지 라벨을 **조기출근**으로 분리. `조퇴자 기본 제외` 설정은 만들지 않음
  - **D7** `전원 빼기`·`전원 식사로 되돌리기` 실행 직후 **5초 Undo 토스트**(누르면 직전 상태 복원) 표시. 1단계 `disabled` 조건(근무표 없는 날·출근 0명·되돌릴 체크 없음)과 두 버튼 위치 유지. 조퇴자 일괄 빼기에도 같은 Undo 적용
  - **D8** 모바일(≤560px) **하단 고정 바**(`저녁 N명 · [공유] [복사]`) 추가 — 첫 화면에서 스크롤 없이 닿고, 본문 하단 패딩 100px로 가림 방지. 고정 바 복사도 `copyBtn`과 같은 잠금 조건(근무표 없는 날·식사 0명) 적용. 기존 `.actions` 유지, 중복 `textarea`는 **직접 복사** `<details>` 접기로 정리. 근무표 관리 모달이 열려 있을 때는 하단 바를 숨겨 시트를 가리지 않게 함
  - **D9** **[공유]** = `navigator.share({ title, text })`, 미지원·실패 시 클립보드 복사 폴백. 공유 문구에 제외·휴무 인원 포함 — `[명동점] 12/13(일) 저녁 15명 / 식사: … / 제외 3명 · 휴무 6명`
  - **D10** 휴무 텍스트 대비 `--off-text` 라이트 `#A8A29E→#57534E`(6.66:1), 다크 `#57534E→#A8A29E`(6.93:1). 관리 탭·날짜 입력·모달 닫기·주요 버튼·회차 화살표·명단 빼기 등 터치 영역 **44px** 확보. 카드 토글 후 **같은 카드로 포커스 복원**, 모달 열 때 내부 첫 포커스·닫을 때 원래 버튼 복귀, `#eatCount`·`#summaryBox`에 `aria-live="polite"`. 이름 옆 `🍽️`는 이름 위 별도 줄(13px)로 옮겨 취소선으로 보이지 않게 수정
- **변경 파일**: `dinner/index.html`, `AI/CHANGELOG.md`
- **변경 이유**: 매일 저녁 21명 식사 인원을 확정해 카톡으로 공유하는 흐름에서 손이 덜 가고(고정 바·한 번에 빼기), 잘못 눌러도 되돌릴 수 있게(D7), 휴대폰에서 읽기 쉽고 누르기 쉽게(D10) 만들기 위해 — 1단계(까비) 뒤 2단계 지시(D6~D10)
- **테스트 결과**: 로컬(http) Playwright — 1440×900 / 390×844 / 320×700 라이트·다크 가로 넘침 **0px**, 콘솔·페이지 오류 **0건**(84개 검사 전부 통과). D6(12-05 조퇴·반차 3명, 7:30 민주만 `조기출근`으로 식사 유지, 15→12명·복원), D7(전원 빼기 0명→Undo 15명, 전원 식사로 되돌리기 Undo, 5초 뒤 자동 사라짐), D8(390×844 scrollY=0에서 고정 바 61px 노출, 공유/복사 44px, 마지막 카드 가림 없음), D9(문구 `[명동점] 12/13(일) 저녁 15명\n식사: …\n제외 1명 · 휴무 6명`, `navigator.share` 미지원 시 클립보드 폴백), D10(대비 6.66:1·6.93:1, 탭·날짜 입력·닫기 44px, 토글 후 포커스 유지, 모달 포커스 이동·복귀) 확인. 1단계 회귀: 2027-01-01 `?`/`–`/`–`·복사·공유 잠금·전원 출근 확정 21명, 미등록 이름 경고→[명단에 추가]→적용 7명, 병가 사유 보존, 저장 실패 배너, 날짜 기억 모두 통과
- **주의사항**: `sw.js` 버전은 올리지 않았습니다(까비가 병합 후 상향·배포). `localStorage` 키 4종·`<head>` 메타·다른 페이지(`/`, `/fx/`, `/lens/`)는 수정하지 않았습니다. 스크린샷: `/workspace/work/dinner-shots/`

---

## 2026-12-13 (/dinner/ 1단계 P0 수정 — D1~D4·D5-1·D11~D13·D21)
- **날짜**: 2026-12-13
- **작업 내용**:
  - **D1** 근무표가 없는 날(예: `2027-01-01`)을 "전원 출근 21명"으로 계산·복사하지 않도록 수정 — 식사 인원 `–`, 출근 인원 `?`, 휴무 영역 "근무표 정보 없음", 복사/전원 빼기 잠금, 출근 명단 자리에 **근무표 붙여넣기 / 전원 출근(21명)으로 확정** 버튼
  - **D2** 붙여넣기에서 명단에 없는 이름을 메모로 조용히 흡수하지 않고 미리보기 상단에 **미등록 이름 경고 + [명단에 추가]** 버튼(누르면 명단 추가 후 자동 재파싱). 적용 시 미등록 이름이 남아 있으면 확인 한 번
  - **D3** 편집 탭에서 `병가`·`공가`·`생일반차` 옵션 추가, 목록에 없는 기존 사유는 옵션으로 살려두고 저장해도 덮어쓰지 않음(사유 분류를 "반차·조퇴·시각 = 조퇴 계열, 나머지 = 휴무 계열"로 변경)
  - **D4** `localStorage` 저장 실패 시 상단 고정 경고 배너(`#saveWarn`, role=alert) + 토스트. 시작 시 저장 가능 여부를 한 번 확인해 생활 보호 모드에서도 바로 알림
  - **D5-1** `dinner/index.html`에 `noindex, nofollow, noarchive` 메타, 루트 `robots.txt`에 `Disallow: /kkabi-office/dinner/`·`/dinner/` 추가
  - **D11** `sw.js` v65 — `ASSETS`에 `/dinner/`·`/dinner/index.html`·`/dinner/manifest.webmanifest` 추가, 오프라인 폴백을 요청 경로별 화면으로 분리(`/dinner/`가 비서실 홈으로 뜨던 문제), 설치 시 파일 하나가 실패해도 나머지는 캐시
  - **D12** `dinner/manifest.webmanifest` 신규 — 홈 화면에 추가 시 "저녁식사" 앱으로 standalone 실행(테마 `#EA580C`)
  - **D13** 보던 날짜를 `sessionStorage` → `localStorage`로 이전(기존 값 1회 마이그레이션), 새로고침·재방문·새 탭에서 유지
  - **D21** 비서실 홈(`index.html`) 오른쪽 "홈 화면에 추가" 팁 아래에 **🍽️ 저녁식사 체크 바로 가기** 링크 추가
  - 부수 수정: 붙여넣기 첫 구역에서 `7:30 호년`처럼 시각이 붙은 이름이 `휴무`로 잡히던 파서 오류 수정(조기 출근 `7:30`으로 인식)
- **변경 파일**: `dinner/index.html`, `dinner/manifest.webmanifest`(신규), `sw.js`(v65), `robots.txt`(신규), `index.html`, `AI/TECHNICAL.md`, `AI/CHANGELOG.md`, `AI/CURRENT_TASK.md`
- **변경 이유**: 1월 새 달 휴무표가 오기 전에도 숫자가 틀어지지 않게 하고(매일발생 예정), 직원 실명·휴무표의 검색엔진 노출을 줄이고, 저장 실패·오프라인 진입·날짜 기억 같은 매일 겪는 결함을 없애기 위해
- **테스트 결과**: 로컬(http) Playwright — 1440×900 / 390×844 / 320×700 가로 넘침 0px, 콘솔·페이지 오류 0건. D1(2027-01-01: `?`/`–`/`–`, 복사 잠금, 확정 후 21명, 되돌리기 정상), D2(수빈 경고 → 추가 → 12-22 휴무 2명·식사 20명), D3(병가 저장 후 편집탭 저장해도 병가 유지), D4(저장 차단 시 배너·토스트 노출), D13(새로고침·새 탭에서 12-24 유지) 확인. 서비스워커 v65 설치 후 오프라인에서 `/dinner/`·`/fx/`·`/lens/`·`/` 모두 자기 화면으로 열림
- **주의사항**: `/dinner/`는 여전히 기기별 `localStorage`라 직원끼리 같은 숫자를 보려면 복사문 공유가 필요(2단계 이후 과제). 2단계(까바: D6~D10 UI·접근성) 작업은 `AI/CURRENT_TASK.md` 참고 — 같은 `dinner/index.html`을 동시에 고치지 않도록 이 커밋 이후에 시작

---

## 2026-12-12 (AI 협업 기반 구축)
- **날짜**: 2026-12-12
- **작업 내용**: 프로젝트 전체 구조 분석 및 AI 협업 문서 체계(`AI/` 폴더 6종) 구축
- **변경 파일**:
  - `AI/MASTER.md`
  - `AI/CURRENT_TASK.md`
  - `AI/DESIGN.md`
  - `AI/UX.md`
  - `AI/TECHNICAL.md`
  - `AI/CHANGELOG.md`
- **변경 이유**: ChatGPT · Muse · Pickle · Kling · GitHub가 동일한 프로젝트 맥락과 보호 규칙을 공유하며 안전하게 협업할 수 있는 기반 마련
- **테스트 결과**: 기존 HTML/CSS/JS/`sw.js` 무수정 확인(기능·URL·디자인 변경 없음)
- **주의사항**: 코드나 에셋 변경이 아니므로 `sw.js` 버전(`kkabi-office-v64`)은 유지함. GitHub Actions는 현재 무빌드 정적 구조상 필수가 아니며, 필요 시 웹 편집기로 추가 필요.

---

## 2026-12-12 (직전 코드 반영 이력 요약)
- **날짜**: 2026-12-12 (`54f4781` ~ `9a90587`)
- **작업 내용**: 명동점 저녁식사 체크 공개 페이지(`/dinner/`) 추가 및 모바일(≤560px) 헤더·관리 모달 탭 레이아웃 개선
- **변경 파일**: `dinner/index.html`, `sw.js` (`v64`)
- **변경 이유**: 매장 출근 인원 저녁식사 체크 및 근무표 관리용 공개 웹페이지 요청 반영
- **테스트 결과**: 1440×900 및 390×844 라이브 검증, 12월 31일 근무표 전수 대조 통과
- **주의사항**: 브라우저별 `localStorage`/기본 내장 데이터 기준 동작(서버 DB 미연동)

- **날짜**: 2026-12-12 (`af08320`, PR #22)
- **작업 내용**: `/fx/` 헤더에 단초점 렌즈 가이드(`narcion-spec.github.io/option-pro/single-vision/`) 숏컷 버튼 추가
- **변경 파일**: `fx/index.html`, `sw.js` (`v63`)
- **변경 이유**: 까바(`@kkaba1`) 측 PR #22 반영
- **테스트 결과**: 390×844 / 1440×900 KO/EN/中文 가로 넘침 0px, 콘솔 에러 0건 확인
- **주의사항**: `/fx/` 수정 시 `sw.js` 캐시 버전 동반 상향 필수
