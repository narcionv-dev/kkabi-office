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
├── robots.txt                # 검색엔진 수집 차단 (/kkabi-office/dinner/)
├── index.html                # 까비 비서실 메인 페이지 (1,280줄)
├── manifest.webmanifest      # PWA 매니페스트(비서실 홈)
├── sw.js                     # 전체 경로 공용 오프라인 캐시 서비스워커 (현재 v65)
├── favicon.svg               # 빨간 'ㄱ' SVG 파비콘
├── icons/                    # PWA PNG 아이콘 4종 (32, 192, 512, maskable-512)
├── fx/
│   ├── index.html            # 환율·계산기·렌즈 견적·체험·설계 (11,937줄)
│   └── assets/               # 실사 WebP/JPG 이미지 26개 (scene-*, coat-*, glare-*, eye-lens)
├── lens/
│   ├── index.html            # 초기 렌즈 가이드·환율·계산기 (3,868줄)
│   └── assets/               # 실사 이미지 12개
├── dinner/
│   ├── index.html            # 명동점 저녁식사 체크 (1,356줄, 외부 에셋 없음)
│   └── manifest.webmanifest  # /dinner/ 전용 PWA 매니페스트 (start_url "./", display standalone)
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
  - `/fx/`: `fx_amount`, `fx_calc_cur`, `fx_calc_history`, `fx_favs`, `fx_fee_pct`, `fx_from`, `fx_rates_cache`, `fx_tab`, `fx_to`, `lens_lang`, `lens_sel`
  - `/lens/`: 위 `/fx/` 키 + `lens_tab`
  - `/dinner/`: 4개 키 — `dinner_sched_v1`(날짜별 근무표 수정값, localStorage), `dinner_members_v1`(멤버 명단, localStorage), `dinner_eat_v1`(날짜별로 뺀 사람 `{이름:0}`, localStorage), `dinner_date_v1`(마지막으로 보던 날짜, v65부터 **localStorage**)
    - 날짜는 v64까지 `sessionStorage`이었고, v65에서 `localStorage`로 옮기며 기존 값은 1회 이전됩니다.
    - `DEFAULT_MEMBERS`(21명)·`DEFAULT_SCHEDULE`(2026년 12월)은 코드에 내장된 기본값이며, 저장된 수정값이 있으면 그쪽이 우선합니다.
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

1. **단일 서비스워커(`sw.js`) 공유**: `/`, `/fx/`, `/lens/`, `/dinner/`가 최상위 `sw.js` 하나를 공유하므로, 한 페이지를 고치고 `CACHE` 버전을 올리면 전체 캐시가 함께 갱신됩니다. (단, `navigate` 요청은 네트워크 우선 전략 사용, 오프라인 폴백은 요청 경로에 맞는 화면 — `/dinner/` → `./dinner/index.html`)
2. **공개 저장소 보안**: 저장소가 Public이므로 개인 실명·전화번호·주소·API 시크릿을 절대 코드에 포함하지 않습니다.
3. **GitHub App 권한 제약**: Pickle의 GitHub 연동 앱에는 `.github/workflows/*.yml` 푸시(`workflows`) 권한이 없습니다. 추후 GitHub Actions 워크플로우를 추가할 때는 GitHub 웹 편집기나 저장소 소유자 계정으로 직접 커밋해야 합니다.
4. **대용량 인라인 파일 주의**: `fx/index.html`이 약 11,937줄로 크므로 수정 시 정확한 구간 탐색과 문법 검증(JS 파싱·콘솔 에러 0건 확인)이 필수입니다.
5. **`/dinner/` 검색엔진 차단**: `dinner/index.html`의 `<meta name="robots" content="noindex, nofollow, noarchive">`와 루트 `robots.txt`(`Disallow: /kkabi-office/dinner/`)로 색인을 막습니다. 직원 실명·휴무표가 공개 저장소·공개 URL에 들어 있으므로 이 두 줄을 지우지 않습니다.
