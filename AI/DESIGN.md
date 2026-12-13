# 까비오피스 디자인 시스템 (DESIGN)

현재 저장소의 실제 CSS 코드에서 확인된 디자인 토큰과 컴포넌트 규칙만 기록합니다. (추측이나 미적용 스타일은 적지 않습니다.)

---

## 1. 페이지별 디자인 테마 및 색상 (`:root`)

### A. `/` 까비 비서실 (`index.html`) — 픽셀 레트로 (라이트 전용)
- 배경: `--bg: #FFF6E9`, `--bg2: #FFEDD8`, `--card: #FFFDF8`
- 텍스트: `--ink: #33261F`, `--ink-soft: #7E6A5A`
- 테두리: `--line: #EAD7BF`, `--line-2: #E0C9AC`
- 포인트: `--red: #E4402F`, `--red-deep: #B92A1D`, `--green: #4F9D5D`

### B. `/fx/` & `/lens/` 계산기·렌즈 가이드 — 모던 블루 (라이트/다크 자동)
- **라이트 모드**:
  - `--bg: #f4f6f9`, `--card: #ffffff`, `--card-sub: #f8fafc`
  - `--text: #111827`, `--text-sub: #6b7280`, `--border: #e5e7eb`
  - `--accent: #2563eb`, `--accent-soft: #eff6ff`, `--accent-text: #1d4ed8`
  - `--chip-bg: #f3f4f6`, `--chip-hover: #e5e7eb`, `--good: #059669`
- **다크 모드** (`@media (prefers-color-scheme: dark)`):
  - `--bg: #0f172a`, `--card: #1e293b`, `--card-sub: #162032`
  - `--text: #f8fafc`, `--text-sub: #94a3b8`, `--border: #334155`
  - `--accent: #3b82f6`, `--accent-soft: rgba(59, 130, 246, 0.16)`, `--accent-text: #60a5fa`
  - `--chip-bg: #273449`, `--chip-hover: #334155`, `--good: #34d399`

### C. `/dinner/` 명동점 저녁식사 체크 (`dinner/index.html`) — 웜 오렌지 미니멀 (라이트/다크 자동)
- **라이트 모드**: `--bg: #FAF7F2`, `--card: #FFFFFF`, `--text: #1F1D1A`, `--muted: #78716C`, `--line: #E7E0D6`, `--accent: #EA580C`, `--accent-soft: #FFF1E6`, `--accent-border: #FDBA74`, `--off-bg: #F3EFE9`, `--off-text: #A8A29E`, `--badge-bg: #FEF3C7`, `--badge-text: #92400E`, `--soft: #F7F3ED`, `--danger: #B91C1C`
- **다크 모드**: `--bg: #161412`, `--card: #221F1C`, `--text: #F5F2ED`, `--muted: #A8A29E`, `--line: #36312C`, `--accent: #FB923C`, `--accent-soft: #3A2214`, `--accent-border: #9A3412`, `--off-bg: #1C1917`, `--off-text: #57534E`, `--badge-bg: #451A03`, `--badge-text: #FDE68A`, `--soft: #1C1917`, `--danger: #F87171`

---

## 2. 폰트 (Typography)

- **`/`**: `--pix: 'Galmuri11', 'Galmuri14', ui-monospace, SFMono-Regular, 'Noto Sans KR', sans-serif`, `--sans: 'Noto Sans KR', -apple-system, BlinkMacSystemFont, 'Apple SD Gothic Neo', 'Malgun Gothic', system-ui, sans-serif` (외부 CDN 웹폰트 사용)
- **`/fx/`, `/lens/`**: `-apple-system, BlinkMacSystemFont, "Apple SD Gothic Neo", "Noto Sans KR", sans-serif` / 수치·코드용 `ui-monospace, SFMono-Regular, Menlo, monospace` (`font-variant-numeric: tabular-nums` 적극 사용)
- **`/dinner/`**: `"Pretendard", "Malgun Gothic", -apple-system, BlinkMacSystemFont, "Apple SD Gothic Neo", sans-serif` (로컬/시스템 폴백)

---

## 3. 모서리 · 그림자 · 여백

- **모서리 (`border-radius`)**:
  - 카드 기본: `/fx/`·`/lens/` `var(--radius)`(`18px`)·`16px`·`14px`, `/dinner/` `16px`·`20px`, `/` `18px`·`14px`
  - 버튼/입력창/칩: `12px`, `11px`, `10px`, `9px`, `8px`
  - 배지/필(Pill): `999px` (완전 둥근 알약형), 원형 아이콘/점 `50%`
- **그림자 (`box-shadow`)**:
  - `/fx/` 라이트: `0 2px 12px rgba(15, 23, 42, 0.06)` / 다크: `0 4px 16px rgba(0, 0, 0, 0.28)`
  - 어두운 광학 스테이지(`.try-stage`, `.tpl-stage`, `.dsn-stage`): `0 10px 26px rgba(15, 23, 42, 0.26)` ~ `0 16px 34px rgba(8, 15, 26, 0.34)`

---

## 4. 주요 컴포넌트 · 입력창 · 버튼 · 아이콘

- **버튼**: 탭 전환 버튼(`.tab-btn`, `data-tab`), 칩 선택 버튼(`.thk-chip`, `.try-env-btn`, `.tpl-btn`), 토글(`.try-toggle`), 액션 버튼(`touch-action: manipulation`, `:active { transform: scale(0.985); }`).
- **입력창**: 숫자/텍스트 인풋, 범위 슬라이더(`input[type="range"]`, `accent-color: var(--accent)`), 근무표 붙여넣기 `textarea`.
- **카드**: 접이식 카드(`<details>` + `summary.fold-head`), 요약/결과 카드, 전체 화면 확대 뷰어(`.tzoom`).
- **아이콘**: SVG 파비콘(`favicon.svg`), PWA PNG 아이콘(`icons/icon-192.png`, `icons/icon-512.png`, `icons/icon-maskable-512.png`), UI 내 이모지·인라인 SVG 아이콘.

---

## 5. 반응형 구조 (모바일 UI vs PC UI)

- **`/`**: `@media (max-width: 860px)`, `@media (max-width: 520px)` 기준 모바일 1열 전환.
- **`/fx/`**: 모바일 우선 기본 레이아웃 + `@media (min-width: 520px / 720px / 820px / 860px / 900px / 1180px / 1500px / 1800px)`에서 2열 비교 그리드(`.thk-panes`, `.dsn-layout`) 및 최대 폭 제한(`max-width: 720px / 820px`) 적용. 소형 화면 대응(`@media (max-width: 430px / 400px / 380px)`).
- **`/dinner/`**: `@media (max-width: 560px)`에서 헤더·섹션 제목·관리 탭 4개 줄바꿈(`flex-wrap`) 적용.

---

## 6. 애니메이션 (`@keyframes`)

- **`/`**: `blink` (커서/눈 깜빡임), `pulse` (상태 점 강조)
- **`/fx/`**: `trySwim` (가입도 시야 흔들기 주변부 일렁임), `ccpRun`, `spin` (로딩), `@media (prefers-reduced-motion: reduce)` 존중
- **`/lens/`**: `ltcPulse`, `spin`
- **`/dinner/`**: 별도 `@keyframes` 없음

---

## 7. `/fx/` 모바일·터처 규격 (2026-12-13 실측 · Task C 목표)

매장에서 손님 앞에서 한 손으로 쓰는 화면 기준. 아래는 **현재 값 → 목표 값**이며, 2026-12-13 P0 배포 시점에는 아직 적용 전입니다.

| 항목 | 현재(390/320) | 목표 |
| --- | --- | --- |
| 탭바 높이 | **27.5px** (390) / 38px (320) | **≥40px(권장 44px)** |
| 탭 글자 | **9.9px** | **≥11px** |
| 비활성 탭 대비 | **4.39:1** | **≥4.5:1** (`--text-sub` 한 단계 진하게) |
| 가격 셀(`.price-cell`) | 38px 미만 | **44px** |
| 설계 무대(`#dsnStage`) | 768에서 702×560(정사각) | **`max-height: 46vh`** + `aspect-ratio` 해제/2열 |
| 통화 선택창 | 320 EN에서 8px 넘침(`max-width:220px`) | `max-width: min(220px, 100%)` + 행 `min-width:0` |
| 모달 하단 안내문 | 4뷰포트 모두 화면 밖 | 데스크톱(≥1024) 2단, 모바일은 스펙표 위로 |

- 색: 새 상태 배너는 라이트 `#fffbeb`/`#92400e`(경고)·`#fef2f2`/`#b91c1c`(오류), 다크 `#3a2a10`/`#fde68a`·`#3b1414`/`#fecaca`. 탭·버튼과 같은 12px 라운드, 글자 12.5px.
- 원칙: 하단 **고정 요소 신설 금지**, 5탭 라벨 문구 변경 금지. 터처 영역은 `touch-action: manipulation` 유지.
