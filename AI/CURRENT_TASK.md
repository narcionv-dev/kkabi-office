# 현재 작업 지시서 (CURRENT_TASK)

새로운 기능을 개발하거나 수정할 때 **ChatGPT(기획/지시) → Muse(디자인) → Pickle(구현/검증) → Kling(영상/모션)** 순서로 이 문서를 기준으로 작업을 전달하고 결과를 기록합니다.

---

## Task
`/fx/` 베타 **P0 4건 + P1 9건 정리 — 고객 노출 수치·오프라인·모바일 손**

- 기준 커밋: `01557cf` (`main`, `sw.js` v66) · 진단: `work/fx-review/fx-review.md` (2026-12-13 11:30)
- 담당 분담
  - **까비(우리)**: Task A(P0 수치 3건) · Task B(`/fx/` 단독 오프라인·설치) · Task C(모바일·모달 CSS) · `AI/` 문서·`sw.js` 배포
  - **까바(`@kkaba1`)**: Task D(렌즈 설계 DBL 슬라이더 UX 마감) — 예고한 PR 그대로, 병합 후 우리가 P1-3·4·5를 그 위에서 손댐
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

### Sprint 2 — Task C: 모바일·태블릿 손·눈 (CSS, 다음 차례)
- **P1-1** 390 이하 탭 높이 ≥40px(권장 44)·글자 ≥11px·비활성 대비 ≥4.5:1
- **P1-6** 320 EN 통화 선택창 8px 넘침 — `.currency-select{max-width:min(220px,100%)}` + `min-width:0`
- **P1-7** 한미 5등급 표가 390에서도 32px 스크롤 — 390 이하 카드형/스크롤 힌트
- **P1-8** 좌·우 비교 모달 하단 안내문이 4뷰포트 모두 화면 밖 — 데스크톱 2단, 모바일 안내문 위치 조정
- 금지: 5탭 라벨 문구 변경, 하단 고정 요소 신설, 가격·스펙 수치 변경

### Sprint 3 — Task D: 설계·수치 일관성 (까바 PR 병합 후)
- **P1-3** 도수(Rx)가 설계 탭에 안 넘어감 · **P1-4** 768 설계 1열·무대 여백 · **P1-5** 세 화면 기본 처방/단위 불일치 + Add 이중계산

### Sprint 4 — 정리
- **P1-2** 해시 딥링크·뒤로가기 · **P1-9** 이미지 1.06MB 즉시 로드·`user-scalable=no` · P2 8건

## Do Not
- 가격표·렌즈 스펙·두께/설계 수치(`cap`·`formula`·`BLUR_GAIN`·`VIS_GAIN`·`sag`) 변경 금지 — 수치 모델 변경은 사용자 확인 후
- 기존 `localStorage` 키 이름·스키마(`fx_amount`, `fx_from`, `fx_to`, `fx_rates_cache`, `fx_tab`, `lens_sel` 등) 변경 금지 — 추가 키만 허용(`fx_to_foreign`)
- 까바가 잡고 있는 `#panelDesign`·`dsn*` 구간 동시 수정 금지(Task D 병합 후)
- `sw.js`를 두 사람이 동시에 고치지 않기 — 배포 담당(까비) 1명이 버전 상향까지 맡음
- 확인되지 않은 렌즈 스펙·직원 정보·개인정보를 코드에 넣지 않기

## Files to modify
- `fx/index.html` (JS 3구역 + `<head>`), `fx/manifest.webmanifest`(신규), `sw.js`(v67)
- Task C: `fx/index.html` 상단 `<style>` 위주 + 소량 JS
- `AI/CURRENT_TASK.md`, `AI/UX.md`, `AI/TECHNICAL.md`, `AI/DESIGN.md`, `AI/CHANGELOG.md`

## Acceptance Criteria
- [x] 견적 200,000원 적용 직후 `from=KRW`, `to≠KRW`, 받는 금액이 실제 환산값, 새로고침 후에도 유지
- [x] `200+10%`=220 · `200000−10%`=180000 · `200000+10%`=220000 · `200000×10%`=20000 · `200000÷10%`=2000000 · `1÷3`=0.33333333 · `(1+2)×3`=9
- [x] API 차단 + 캐시 없음: 오류 문구 즉시 표시, 결과 잠금, `[다시 시도]`로 복귀 / 캐시 있으면 저장 시각 표시
- [x] 새 프로필에서 `/fx/`·`/fx/index.html`만 열고 오프라인 새로고침 — 5탭·이미지 정상, SW `kkabi-office-v67`
- [x] 4뷰포트(1440/768/390/320) × KO/EN/中文 콘솔 오류 0, 기존 기능 회귀 0
- [ ] 320 EN 넘침 0 · 탭 40px↑ · 모달 안내문 화면 안 (Task C)

## Test Result
- **Sprint 1~2 (까비, 2026-12-13, 로컬 http/https Playwright 91검사 중 89 통과)**
  - P0-1: 견적 200,000원 → `KRW→USD 141.29`, 토스트 `200,000원 → 141.29 USD로 환산했어요`, 새로고침 후 유지
  - P0-2: 위 15케이스 + 단독 `%`, `1/0`, `AC` 직후 `%`, 연속 `%%` 모두 NaN 없음
  - P0-3: 차단+무캐시 → 빨간 배너·재시도·`to` 공백·다중통화 `—`·견적 적용 `disabled` / 캐시 → 노란 배너·시각 표시·정상 계산 / 200+깨진 응답 4종 모두 잠금 / 재시도 후 LIVE 복귀
  - P0-4: 오프라인 `/fx/`·`/fx/index.html` 각각 5탭·이미지 33장 깨짐 0·콘솔 0
  - 매트릭스: 12조합 콘솔·페이지 오류 0. 남은 2건은 기존 결함(320 EN 8px 넘침)
- **Sprint 2 Task C**: (진행 시 기록)
- **Sprint 3 Task D**: (까바 PR 병합 후 기록)

## Final Result
- Sprint 1~2: `main` 커밋 (2026-12-13, `/fx/` P0 4건 — Task A·B + `sw.js` v67) — 라이브 `https://narcionv-dev.github.io/kkabi-office/fx/`
- Sprint 2 Task C: (커밋·라이브 확인 후 기록)
- Sprint 3 Task D: (병합 후 커밋 해시·라이브 확인 기록)

## 이전 작업 (완료)
- `/dinner/` 1단계(D1~D4·D5-1·D11~D13·D21, 까비) → `main` 배포 · 2단계(D6~D10, 까바 PR) → `main` 병합(`01557cf` 직전), `sw.js` v65→v66. 상세는 `AI/CHANGELOG.md` 2026-12-13 항목.
