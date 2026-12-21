# 누진마크 공동 수집·검증 가이드 (MARK_COLLECTION)

이 문서는 **`/mark/` 누진 마크 검색기(화면 14,904건)** 를 여러 작업자가 함께 키우기 위한 공통 기준입니다. 데이터를 새로 넣거나, 제조사 공식 카탈로그와 대조해 `공식 확인` 으로 승격하거나, 화면(`/mark/index.html`)을 고칠 때 이 문서를 먼저 읽습니다.

- 대상 페이지: `mark/index.html`(화면·검색·필터·도식) + `mark/markings.js`(브라우저 로컬 데이터 — SEIKO JP spec 118 · CZV 48 포함) + `mark/hoya-amplitude-20260401.js`(호야 앰플리튜드 카탈로그 16건 — 화면에서만 합침) + `mark/hoya-2026-kr.js`(45건) + `mark/essilor-nikon-2026-kr.js`(154건) + `mark/hoya-2026-price.js`(2026 소비자가)
- 배포: `https://narcionv-dev.github.io/kkabi-office/mark/`
- 공통 규칙: `AI/MASTER.md`(§4 개발 규칙, §6 절대 보호 규칙)를 그대로 따릅니다.

---

## 1. 목적

1. 매장에서 손님이 가져온 렌즈의 **비측 각인만으로 제품을 찾아낸다**. 각인 → 제조사·제품명·굴절률·누진대·MFH.
2. 지금 데이터는 **국내 유통 원문(엑셀) 3,883건 + 해외 10,806건 = 14,689건** 이고, 화면에는 여기에 **호야 앰플리튜드 카탈로그 16건**, **HOYA 2026 가격표 국내 신규 45건**, **에실로·바리락스·니콘 2026 국내 신규 154건**이 더해져 **14,904건(국내 4,098)** 으로 보입니다 — 해외 = Clic-Optic 5,420 · Grez Optic 4,340 · EPIC 2026 555 · ABDO 2020 156 · **SEIKO JP spec 118** · **ABDO 2018 104(기존 56 + CZV 48)** · OptoGrid 90 · Varilux 2026 20 · EPIC 2020 잔존 3 (Clic-Optic과 같은 8건 접음). 이 중 **공식 자료 11종과 대조가 끝난 1,929건**만 `공식 확인` 이고 나머지 **12,975건은 `카탈로그 확인 필요`** 입니다(2026-12-21 1단계 SEIKO JP·CZV 반영 후; 이전 PR #44 기준은 14,738건·1,763건).
   - 2026-12-21 1단계 공식 근거 166행을 추가했습니다 — **SEIKO JP spec 118행**(SEIKO Optical Products 「設計・スペック」 5개 페이지의 品質保証マーク, 공식 확인·위치 미기재) + **CZV 48행**(ABDO 2018 Hidden Markings p.342, 신규 브랜드). 상세는 §4.4.4.
   - 2026-12-16 PR #32에서 ABDO 2020(Zeiss 156건)을 새로 편입하면서, 같은 제품을 여러 자료가 각각 갖고 있던 162행(ABDO 2018 64 · OptoGrid 92 · EPIC 6)이 `src`(교차 출처)로 합쳐져 총계가 11,120 → 11,114로 바뀌었습니다. 각인·굴절률·제조사 값이 같은 행만 합쳤고, 다른 값은 그대로 두었습니다.
   - 2026-12-16 PR #33에서 호야 앰플리튜드 맥스·클래식 카탈로그(2026-04-01판 v40 p.12) 16건을 `mark/hoya-amplitude-20260401.js` 로 더했습니다. 카탈로그에 각인 위치·MFH·가격 단위가 없어 **`공식 확인` 으로 승격하지 않고** `제품마크 … · 위치 미확인` 으로만 보여 줍니다.
   - 2026-12-16 PR #34에서 Clic-Optic 추가 수집분을 반영해 **2,100 → 5,420건**(커버리지 6,908건 중 78.5%)이 됐습니다. 기존 v78 Clic-Optic 2,100건은 새 수집분에 값 변경 없이 전부 포함되어 있고, 신규 +3,320건이 더해져 **화면 14,446건 · 제조사 칩 96개(+제조사 미상 7건)** 가 됐습니다. Clic-Optic 표기가 다른 제조사 4종(`Carl Zeiss` 341 · `MEGA OPTIC` 154 · `OPTISWISS` 275 · `OPHTALMIC` 155)은 PR #32 정규화 규칙대로 `CARL ZEISS`·`Mega Optic`·`Optiswiss`·`Ophtalmic` 으로 맞추고, 새 Clic-Optic 행 중 Grez Optic과 완전히 같은 `RODENSTOCK MyCon 2` 4건은 Grez 행을 접어 Clic 행 `src` 에 남겼습니다.
   - 2026-12-17 PR #35에서 Muse v3 공식 차트북·각인표 대조분을 교차 확인해 **HOYA 69건(57키, `HOYA Centration Chart Book 2023`) · Shamir 138건(122키, `Shamir SHA-REF-MAR-032725 PDF`) · Signet Armorlite 3건 + VERRES KODAK 8건(11키, `KODAK Semi-Visible Marks PDF`) = +218건**을 승격했습니다(697 → 915건). 후보 151건 중 Clic-Optic `Driver Intelligence Sun`/`Moon` PAL 2건은 기존 MFH 11 vs 공식 18 불일치로 보수 제외했고, HOYA 불일치 10건·Shamir/KODAK 불일치 38건은 넣지 않았습니다. 키는 `출처|제조사|제품명|ns[0]`(첫 번째 비측각인) 형식입니다.
3. 이 문서의 목표는 그 확인 건수를 **근거가 남는 방식으로** 늘리는 것입니다. 확인하지 못한 값을 `공식 확인` 으로 올리지 않습니다.

---

## 2. 역할 분담

| 담당 | 맡는 일 | 하지 않는 일 |
| --- | --- | --- |
| **사용자(주민균)** | 매장 안에서 볼 수 있는 **실물 카탈로그·식별표 PDF/사진** 제공, 국내 유통 브랜드명 확인(예: `/fx/` 견적의 `한미`), 현장에서 각인 대조 결과 제보 | — |
| **까바 (`@kkaba1` 비서)** | **해외 공개 자료 수집**(Clic-Optic 5,420 · Grez Optic · OptoGrid · EPIC 2020 · ABDO 2018 · Varilux 2026), 수집분 데이터 병합, `/mark/` 기능 PR(검색·필터·도식·카메라) | 공식 대조 없이 `공식 확인` 승격, 다른 사람이 작업 중인 같은 파일 동시 수정 |
| **까비 (주민균 비서)** | **국내 자료 정규화**(엑셀 6열 → `markings.js`), 데이터 교차 검수·병합, `sw.js` 캐시 버전·GitHub Pages 배포, 라이브 검증 | 확인되지 않은 수치 생성, 실물/공식 자료 없이 승격 |
| **Muse** | **SVG 각인 도식**, 출처/버전 배지, 후보 비교 화면 디자인, **데이터 스키마 검수**(필드 이름·빈 값 표기) | 데이터 값 자체의 진위 판정 |
| **키링** | **매장 카운터 실무 관점 검수** — 안경사/착용자 시점 토글, ADD 판독 팁, 손님이 보는 순서 | 데이터 수집·배포 |

- 한 항목의 승격은 **근거를 댄 사람과 검수한 사람이 다르면 더 좋습니다**. 최소한 승격 커밋에는 근거(카탈로그명·연도·페이지)를 남깁니다.
- 역할이 겹치는 파일(`mark/index.html`)은 **한 번에 한 사람**만 고칩니다. 동시 수정이 필요하면 PR을 나눠 순서대로 병합합니다.

---

## 3. 수집 대상 우선순위

1. **국내 다빈도 브랜드**: 케미(케미렌즈), 한미, 대명(대명광학), 에실로, 자이스, 호야, 니콘, 토카이, 세이코.
   - 단, `/mark/` 의 `제조사` 표기와 매장에서 쓰는 **유통 브랜드명이 다를 수 있습니다**(예: `/fx/` 견적의 `한미`). 그래서 첫 작업은 **유통 브랜드 ↔ 데이터 제조사 대조표**를 만드는 것입니다. 이 표가 없으면 "없는 브랜드"와 "이름이 다른 브랜드"를 구분할 수 없습니다.
2. **해외 공개 자료**: Clic-Optic(2차 DB, 5,420건 수집·카탈로그 6,908건 중 78.5%), Grez Optic(4,596 수집 → 4,340 행), OptoGrid(251 → 90 행 — 2026-12-16 ABDO 2020·ABDO 2018과 같은 행이 합쳐짐).
3. **공식 자료(1순위 승격 근거)**: 제조사 카탈로그·식별표·가격표 PDF, 매장 실물 카탈로그 사진.
   - **지금 승격 근거로 쓰는 공식 자료 11종**: Varilux 2026 Design & Material Engraving Symbols Guide(20) · Vision Council **EPIC 2026** Progressive Identifier 현행판(2026-12-04 생성·190쪽, 555) · 구판 **EPIC 2020** eBook 잔존(3) · **ABDO 2020** Hidden Markings(156, Zeiss) · ABDO **2018** Hidden Markings(104, 교차 출처 45건 포함 — 기존 56 + **CZV p.342 48**) · **SEIKO JP spec** 設計・スペック(118, 品質保証マーク · 위치 미기재) · **HOYA Centration Chart Book 2023**(69) · **HOYA 2026 소비자 가격표 Ver.20260401**(504) · **에실로·바리락스·니콘 2026 소비자가격표**(251) · **Shamir SHA-REF-MAR-032725 PDF**(138) · **KODAK Semi-Visible Marks PDF**(11). `mark/markings.js` 의 `OPTICIAN_MARKINGS_OFFICIAL` 에 키와 근거 문자열이 들어 있습니다(1,599키 · 공식 확인 1,929건).
   - **ABDO 2020 파일**: `New-2020-Engravings-April.pdf`(ABDO, 2020-04, 38쪽) — `https://www.abdo.org.uk/wp-content/uploads/2020/04/New-2020-Engravings-April.pdf` (2026-12-16 내려받음, 5.6MB). 텍스트층이 있는 곳은 **Zeiss p36~38**(제품명·굴절률·비측 각인 158행)과 Essilor p5~10(디자인별 'NASAL ENGRAVINGS' 심볼 그림 + 재질 목록 — 코드 문자 없음), Norville 일부뿐입니다. Hoya·Nikon·Rodenstock·Seiko·Shamir·Jai Kudo·CZV·Signet Armorlite 표는 **페이지가 이미지뿐이라 OCR 없이 추출 불가**(ABDO 2018과 같은 한계, OCR 미설치). 추출 스크립트 `work/external-markings/parse_abdo2020.py`.
   - **Rodenstock Tips & Technology 2026**: `https://www.rodenstock-pro.com/dam/jcr:5078cb3e-8eba-44cb-a361-7cb715a540ac/Tips%20and%20Technology%202026.pdf`(256쪽). 각인 설명은 **§7.5 Engraving(7-30~7-32)** 뿐이며, `기능 각인 = 기본곡선 2자리 + 굴절률 + 제품별 주문코드 3자리(I9F·IAE·J2K는 예시)` 구조만 있습니다. **제품별 각인표는 없어 승격하지 않았습니다**(아래 §5.2 검증 참고).
   - **업계 기준 문서(TVC)**: Vision Council **Lens Marking Guidelines v2.0**(2014-06, 2021 재배포) · **Lens Description Standard v2.3**(2025-12). 두 문서는 각인·기준점 용어와 배치 기준을 정할 때 대조합니다 — §5.1.
   - **아직 못 쓰는 부분**: ABDO PDF 12페이지(BBGR·CZV·Hoya·Jai Kudo·Rodenstock·Seiko·Shamir)는 스캔 이미지라 OCR 없이는 추출 불가, EPIC 2026(현행판 포함)의 각인 기호는 90×30 그림 이미지뿐이라 코드 없음, Grez의 Essilor 다수는 각인이 문자 코드가 아니라 심볼 서술임 — 원문 그대로 두었습니다(`work/external-markings/README.md`).
   - `smartweb.eyeyes.com` 카탈로그는 403.14/404/HTTPS 미응답으로 **접근 불가**였습니다(2026-12-15 확인). 접근이 되는 다른 경로를 찾으면 이 문서에 적어 둡니다.

---

## 4. 데이터 스키마

### 4.1 국내 유통분 — `window.OPTICIAN_MARKINGS_KR` (`mark/markings.js`)

```js
window.OPTICIAN_MARKINGS_KR = {
  b: ["니덱", "니콘", ...],        // 제조사 사전(인덱스 참조)
  n: ["클라비스 GL", ...],         // 제품명 사전(인덱스 참조)
  r: [ [브랜드idx, 제품명idx, 굴절률, 소비자가, 누진대, 누진마크], ... ]
}
```

| 열 | 의미 | 비고 |
| --- | --- | --- |
| 0 | 제조사 인덱스(`b`) | |
| 1 | 제품명 인덱스(`n`) | |
| 2 | 굴절률 | `1.50` `1.56` `1.60` `1.67` `1.74` … |
| 3 | 소비자가 | 국내 원문 값 |
| 4 | 누진대 길이 | `-` 는 **자료에 값이 없음** 표기 — 지우지 않습니다 |
| 5 | 누진마크(비측 각인) | 예: `TP 25`, `*P` |

- 원본은 `누진렌즈 마크자료 검색.xlsx` 의 `누진마크 전체` 시트(6열)입니다. 엑셀에 **MFH·피팅 크로스·도식·비고 열은 없습니다**(21개 제조사 시트 합계 3,883행 동일).

### 4.2 해외 수집분 — `window.OPTICIAN_MARKINGS` (배열)

```js
{ b:"ESSILOR", n:"Varilux E 2 Airwear", ns:["*P","**P"], tx:"로고형", tp:"",
  i:"1.59", m:"Polycarbonate", f:"14", corr:"", s:"Clic-Optic", src:["Grez Optic"], img:["varilux-symbols/…png"] }
```

| 키 | 의미 |
| --- | --- |
| `b` / `n` | 제조사 / 제품명 |
| `ns` | **비측(nasal) 각인 목록** — 배열, 여러 코드 가능(Grez·OptoGrid·ABDO 원문의 비측 칸) |
| `tx` | **이측(temporal) 각인** 문자열 — Clic-Optic은 코드, 그림뿐이면 `로고형`, Grez·OptoGrid·ABDO는 원문 이측 칸 |
| `tp` | 유형(설계 유형: `Progressif`·`progressive`·`Standard Progressive` 등 수집 원문) |
| `i` | 굴절률(수집 원문 표기 그대로 — `1.5`·`1.50`·`ORG` 같은 자료별 표기 존재) |
| `m` | 재질 |
| `f` | MFH(피팅 높이). 여러 값이 적힌 자료는 `"14 / 15 / 16"` 처럼 원문 유지, 화면은 최솟값으로 구간 필터 |
| `corr` | 누진대(원문에 값이 있는 58건만) |
| `pu` | 위치 미기재 표시 — `true` 이면 카드 도식 대신 `제품마크 <각인> · 위치 미기재`. SEIKO JP spec 118건(공식 표에 비측/이측 표기 없음) |
| `ax` | 중심 수평축 각인 목록 — `C` 같은 값은 화면에서 제외 |
| `s` | **출처 라벨**(`Clic-Optic`·`Grez Optic`·`OptoGrid`·`ABDO 2018`·`EPIC 2020`·`EPIC 2026`·`Varilux 2026`) — 카드 배지·승격 키에 쓰임 |
| `src` | 같은 항목을 2곳 이상 자료가 확인한 경우의 추가 출처 목록(241건) |
| `img` | 심볼 그림 경로(Varilux 2026 20건 · `varilux-symbols/…png`) |

- **2026-12-15 중복 제거**: Clic-Optic과 해외 5종 사이에 제조사·제품명·굴절률·비측각인이 모두 같은 4건(RODENSTOCK MyCon 1.50/1.60/1.67/1.74)만 접었고, 접힌 출처는 `src` 에 남겼습니다. 그 밖에는 값이 하나라도 다르면 **다른 항목으로 둡니다**(추측 병합 금지).
- **2026-12-16 PR #34 추가 접기**: Clic-Optic 5,420건 반영 때 같은 기준으로 `RODENSTOCK MyCon 2` 1.50/1.60/1.67/1.74 4건이 Grez Optic과 겹쳐 Grez 행을 접고 Clic 행 `src` 에 `Grez Optic` 을 남겼습니다(누적 접힘 8건, Clic-Optic 교차 출처 8행).
- **2026-12-16 PR #34 제조사 표기**: Clic-Optic 행에도 PR #32의 `brand_norm()`(법인 접미사·별칭표)과 기존 다른 출처의 정규 표기를 적용했습니다 — `Carl Zeiss` → `CARL ZEISS` · `MEGA OPTIC` → `Mega Optic` · `OPTISWISS` → `Optiswiss` · `OPHTALMIC` → `Ophtalmic`. 새로 편입된 제조사 15곳(MONT-ROYAL · CODIR · INDO OPTICAL France · HEPHILENS - PRATS FRANCE · OPTIC 2000 · VOLCANE · VERRES KODAK · LEICA EYECARE · ADN OPTIS · DIVEL FRANCE · LESA FRANCE · GREICHE & SCAFF · KRYS · OPTICAL CENTER · optovision)은 원문 표기 그대로입니다.

### 4.3 화면이 만드는 파생 필드

`mark/index.html` 의 `makeItem()` 이 두 형식을 하나로 정규화합니다. 스키마를 바꿀 때는 **이 함수와 검색 인덱스(`hay`, `hayC`, `markHay`, `codes`)** 를 함께 봐야 합니다.

- `markRaw`: 국내는 `mk`(누진마크), 해외는 `ns[0]`
- `idxNum`, `mfhMin`: 굴절률·MFH 숫자 파싱(정렬·필터용)
- `markHay`: **각인 필드만(`mk + ns + tp + ax`)** 모은 정규화 문자열 — 도형 패드 건수(`shapeCount`)·기호 검색(`symHit`)·정렬 가중치가 모두 이 하나를 씁니다(버튼 숫자와 결과 건수가 어긋나지 않게). 2026-12-16(v79)부터 `shapeCount`는 **현재 검색어 결과와의 교집합**을 세고, 기호 토큰은 검색어에 섞여 있어도 `markHay`에서만 찾습니다.
- `tx`/`tp`: 카드의 `유형 · 이측 표기` 는 두 값을 ` · ` 로 잇고, 도식의 이측 칸은 `tx` 만 씁니다(설계 유형이 이측으로 보이지 않게)
- `verified` / `evidence`: `OFFICIAL_VERIFIED` 에 키가 있을 때만 `true`, 값은 근거 문자열(`EPIC 2020 PDF` 등)

### 4.4 검증 상태

| 상태 | 조건 | 화면 표기 | 건수 |
| --- | --- | --- | --- |
| `공식 확인` | 제조사/업계 **공식 PDF와 대조 완료**, 근거 기록됨 | 배지 `공식 확인` + 근거 배지(`EPIC 2026 PDF` 등) | 1,929 |
| `카탈로그 확인 필요` | 수집만 됐고 공식 대조 전 | 배지 `카탈로그 확인 필요` | 12,975 |

- 공식 확인 1,929건 = Varilux 2026 20 · **EPIC 2026 555** · EPIC 2020 잔존 3 · ABDO 2020 156 · **ABDO 2018 104(CZV 48 포함)** · **SEIKO JP spec 118** · HOYA Centration Chart Book 2023 69 · **HOYA 2026 소비자 가격표 504** · **에실로·바리락스·니콘 2026 소비자가격표 251** · Shamir SHA-REF-MAR-032725 138 · KODAK Semi-Visible Marks 11 (전체 14,904건 = 국내 4,098 + 해외 10,806).

- `국내 유통 · 원문 대조` 는 **보조 배지**입니다(국내 3,883건 + 호야 카탈로그 16건은 `국내 · 호야 카탈로그`). "엑셀 원문과는 대조했다"는 뜻이지 공식 대조가 아닙니다.
- 승격은 `mark/markings.js` 의 `window.OPTICIAN_MARKINGS_OFFICIAL` 에 키를 넣으면 `mark/index.html` 의 `OFFICIAL_VERIFIED` 로 그대로 들어갑니다.

```js
window.OPTICIAN_MARKINGS_OFFICIAL = { 'EPIC 2026|ESSILOR|Varilux E 2|': 'EPIC 2026 PDF', … };
function vkey(it){ return (it.s || '') + '|' + it.b + '|' + it.n + '|' + (it.markRaw || ''); }
```

- 키는 **`출처|제조사|제품명|비측각인`** 4요소입니다(v78에서 출처 추가). 출처(`s`)가 키에 들어가므로 **Grez/OptoGrid 행이 같은 제품명의 EPIC 행과 섞여 승격되지 않습니다**. 각인이 다르면 다른 항목이므로 한 제품의 두 번째 각인은 따로 넣습니다.
- **승격 규칙(PR #35부터)**: 2차 DB(Grez Optic·Clic-Optic·OptoGrid) 행이라도 **제조사가 공식 문서에 인쇄한 각인과 정확히 일치**하면 근거값을 남기고 `공식 확인`으로 승격합니다. 2차 DB 자체를 근거로 삼는 것은 금지(근거 없는 승격 금지)이지만, 공식 PDF가 있으면 출처가 2차 DB여도 됩니다. PR #35의 HOYA Centration Chart 69건이 첫 사례, PR #36의 HOYA 2026 가격표 504건이 두 번째입니다. 각인 자리숫자와 행의 굴절률이 어긋나는 행은 승격하지 않습니다(스크립트가 mismatch로 제외).

### 4.4.1 HOYA 2026 소비자 가격표 편입 (2026-12-17, PR #36)

주민균 님이 보낸 호야 『2026 소비자 가격표』(Ver. 20260401, 39쪽) PDF를 근거로 `mark/hoya-2026-kr.js` 와 `OPTICIAN_MARKINGS_OFFICIAL` 260키를 추가했습니다.

- **국내 신규 45건**(마크가 기존 데이터에 없던 것만) — 다이나믹 프리미엄 KR 인디비주얼 `DPI15·DPI13·DPI1L / DPI45·DPI43·DPI4L` · 다이나믹 프리미엄 KR `DPK…` 6 · 다이나믹 씨미트 KR `DK…` 6 · 스텔리파이 콤피 `SS3D·SF3D·SS1D·SF1D` · 스텔리파이 단초점·여벌 `SA3·SA2·SL3·SL` · 스텔리파이 여벌 `SDS5·SDS3·SA5` · 비쥬프로 올데이 `E11·E13·E15·E17` + 인디비주얼 `E1i…` + 플렉스 `E21…E27` + 인디비주얼 `E2i…` 16.
  - `DPI`(인디비주얼) / `DPK`(프리미엄) / `DK`(씨미트)는 서로 다른 마크이므로 섞지 않습니다. 1.74는 다이나믹 KR 라인업에 없습니다.
  - 발란시스 KR(`LK11~LK47`)·라이프스타일 발란시스(`LB11~LB47`)·언루트(`R55V/R53V/RP55V/RP53V`)·앰플리튜드(`APP/APX/APC`)는 **국내 원문 엑셀에 이미 가격과 함께 있어** 새 행을 만들지 않고 그 행에 근거만 붙였습니다(중복 카드 방지).
  - PDF의 `(-)`는 “각인 없음”, `1L`은 1.55/1.50 자리 표기입니다.
- **승격 427건(해외 행) + 32건(국내 원문)** — 마이셀프 `MY/MYP` · 라이프스타일4 `LS…I/U/O` · 워크스타일3 `WS31/33/35/31L` · 워크스타일 비즈니스 `WSB…` · 워크스마트 룸 `DT3/DT1L` · 슈퍼리더 `DL3/DL1L` · 싱크3 프로 `SYi…` · 누릭스 V+ `Ni…` · 언루트 · 앰플리튜드.
- **센서티3(Sensity)는 각인이 없는 코팅·변색 옵션**입니다 — 이 PDF도 센서티 관련 제품마크를 따로 인쇄하지 않습니다. 기존 행의 `1.50 UV400`(센서티)·`Sensity` 변형은 같은 각인을 쓰므로 새 마크를 만들지 않았습니다(발란시스 KR `LK11L`/`LK41L` 등도 같은 이유로 기존 값 유지).
- **레이아웃 차트 33~39쪽**은 `layout` 객체로 들어가 `/mark/` 상단 `📐 HOYA 2026 레이아웃 · 최소 가공 조건` 패널과 근거가 같은 카드의 `.h26` 블록에 쓰입니다 — 누진대별 EP 기준 상·하부림 최소(16mm 12/20 … 11mm 11/14), 워크스타일3 18~24mm(F/N/EP/B), 제품별 EP 조건, 가입도 코드(07~35·F/B/W·200), 디자인 타입(M/A/S/D/E · I/U/O), 각인 위치.

### 4.4.2 에실로·바리락스·니콘 2026 각인·소비자가 + 호야 2026 소비자가 (2026-12-17, PR #37)

주민균 님이 보낸 에실로코리아 『2026년 10월 권장소비자가격표』(71쪽 전체본, G2~G6 p62~65)와 호야 『2026 소비자 가격표』(Ver.20260401, 39쪽)를 근거로 `mark/essilor-nikon-2026-kr.js`(154행·가격 38묶음·레이아웃)와 `mark/hoya-2026-price.js`(가격 35묶음)를 추가했습니다.

- **신규 국내 각인 154건** — 에실로 72: 바리락스 XR Pro(`74/TT/6/5` + `4D`) · XR Track/Fit(`F`) · XR Design(S/R) · 피지오 익스텐시(일반·KAN `한` 병기·Fit·Track) · 아이젠 부스트/스타트(RX·여벌)/K · 이머시아(Fit/일반 × Mid/Room). 니콘 82: Z 5시리즈(씨맥스 얼티밋 `SULZ`·마스터 `SMAZ`·프레지오 파워 `PPZ`·와이드 `WZ`·어드밴스 `ADZ`, 코쪽 `N5/N4/N3/N1` + 누진대 코드 `0/2/4`) · LOHAS 홈(`N40H` 등 20/22mm) · 홈&오피스 프로(`H1/H2/H3` ÷ `N5~N1`) · 솔테스 와이드 프로(`RD/N5~N1`). 컴포트 맥스(Fit/KAN/일반)는 국내 원문에 카드가 있어 새 카드 없이 승격만.
- **기존 행 승격 97건(키 68)** — 에실로 46(컴포트 맥스 6·Fit 12·칸 6, 리버티 3.0 6·Fit 12·클래식 4) · 니콘 51(LOHAS 액티브 9·워크 6·리딩 6, 프레지오 무브 INF 9·퍼스트 9·엔트리 9, 솔테스 와이드 네오 3). 니콘 퍼스트·엔트리는 PDF가 `Π`, 국내 원문이 `N` 표기라 원문 유지 + `Π10` 검색 별칭.
- **2026 권장소비자가(클리어)** — 카드 727건(에실로 118·니콘 133·호야 476 = 국내 69 + 해외 Grez 호야 407)에 `price26`으로 표시. PR #38부터 카드는 **판매가 1개만** 보여 줍니다 — 2026 가격이 있는 카드는 `2026 권장소비자가` 한 줄(기존 국내 행의 기존 자료 가격은 화면에서 감추고 값은 데이터에 보존), 카탈로그 가격 카드는 `카탈로그 권장 소비자가` 블록, 둘 다 없는 기존 브랜드 행만 `소비자가`(it.price) 한 줄입니다. **공급가·원가·할인가는 넣지 않았습니다.** 호야 스텔리파이 콤피는 VP/VPB/SFT 코팅별 가격(250/270/280만 등)을 한 카드에 나열.
- **레이아웃 패널** `#enLayoutPanel` — G2·G3·G4 사양표(굴절률·코팅·음각마크 코쪽/귀쪽 또는 귀쪽/코쪽·도수범위·가입도·누진대) + G6 솔테스 처방 가이드. 모듈 `layout`에서만 그립니다.
- **PR #36 정정** — 호야 2026 PDF p21의 1.55/1.50 비쥬프로 마크 `E1L`/`E1i1L`/`E21L`/`E2i1L`를 PR #36이 `E11`/`E1i1`/`E21`/`E2i1`로 적어 4행과 공식 키 4개를 정정했습니다.
- 새 카드의 `ns`는 비측(코쪽) 각인, `tx`는 이측(귀쪽) 각인입니다. 에실로·바리락스는 PDF가 (코쪽/귀쪽), 니콘은 (귀쪽/코쪽) 순서로 인쇄하므로 카드 도식의 비측·이측도 그 순서를 따릅니다.

### 4.4.3 EPIC 현행판(EPIC 2026) 편입 · OptoGrid 251건 재대조 (2026-12-19, PR #44)

Vision Council `EPIC_Progressive_Identifier_current.pdf`(190쪽·3,948,933B·2026-12-04 생성)를 **현행 공식판**으로 삼아 구판 `EPIC 2020`(465행)을 대체했습니다. 원문 PDF 파일은 저장소에 넣지 않고 사실 데이터만 병합했습니다.

- **파싱** — 항목 번호 1~574 = **574개 항목**, 제조사·제품명 정규화 후 고유 제품 **555건**. 색인(p5~18) 줄바꿈 이름 이어붙임(`Camber Steady Plus Progressive | Distance Vision` 등), 재질 반복 출력 1회만, MFH 다중값 `' / '`(50행)·소수(`16.5`·`13.5`) 보존, 설계 유형 `PAL Design on Front and Back side` 19건, `Several`·빈 칸은 빈 값.
- **대조** — 구판 465행 중 457건 현행판 값으로 대체(출처 `EPIC 2026`·근거 `EPIC 2026 PDF`), 현행판 신규 98건 추가, 구판 전용 5건은 현행 표기로 흡수(`epik Day`→`epik Day 13/15/17/19/21` 등 3 · Rodenstock Canada 접두 오염 2), 현행판에 없는 구판 3건(`Attitude III Fashion 15`·`Kodak Concise`·`KODAK DSII`)만 `EPIC 2020` 유지. 구판 색인 파서가 만든 가짜 제조사 `XS Rodenstock Canada` 소멸(제조사 칩 96→95, 제조사 미상 7→8).
- **각인 없음** — EPIC 현행판의 항목별 식별 기호는 90×30 **그림 이미지**뿐이라 `ns` 빈 값 유지(추측 코드 0). `Fitting cross location`·단종 연도·`Filters`는 기존 스키마 필드가 없어 저장하지 않음.
- **OptoGrid 251건** — 251행(ZEISS 156·Nikon 70·AO 14·Pentax 11) 전부가 현재 241개 각인 행에 이미 반영(ZEISS 151키 → ABDO 2020 공식 승격 151행의 `src`, 90행 = `OptoGrid` 2차 DB · 공식 승격 0). 같은 각인·다른 누진대 10키가 접혀 있던 행의 `corr` 을 `12 / 14`(Presio W 3·Seemax 3) · `13 / 15`(Presio i 4)로 보정.
- **반영 결과(당시)** — 해외 10,640행 · 화면 14,738건 · 공식 확인 1,763건(공식 PDF 10종) · `OPTICIAN_MARKINGS_OFFICIAL` 1,442키. `sw.js`는 `feat/contact-fill-specs` 충돌 방지로 무변경(v94) — 병합 시 v95 범프 필요.

### 4.4.4 1단계 공식 근거 166행 — SEIKO JP spec 118 + CZV 48 (2026-12-21, `sw.js` v103)

2026-12-21 `work/mark-research-2026-12-21/` 조사 산출물 중 **1단계 공식 근거만** 반영했습니다(2단계 `frame3000` 2012 차트·3단계 해외 소비자가는 이번 범위 밖).

- **SEIKO JP spec 118행(91제품 · 고유 마크 37종)**: SEIKO Optical Products 「設計・スペック」 5개 페이지(`superior5g`·`synergy`·`integral`·`pursuit-xneoseries`·`visioneo`)의 **品質保証マーク** 표. `b="SEIKO"`, `n`=공식 표기 제품명, `ns=[mark]`, `tx=""`, `i`=굴절률, `corr`=누진대 문자열, `s="SEIKO JP spec"`, `pu:true`.
  - 공식 페이지에는 비측/이측 위치 표기가 없어 카드 도식 대신 **`제품마크 <코드> · 위치 미기재`** 로 표시합니다(호야 앰플리튜드의 `위치 미확인` 과 같은 방식, 문구만 `markPositionUnlisted`).
  - 공식 표의 `シナジー 1.50` 굴절률 `1.60`(アッベ数 58)은 **원문 그대로 보존**했습니다(1.50으로 고치지 않음).
  - 신규 각인 코드 **34종**(`FG·1F·2F·4F`, `GT/GY/GI`, `1I/2I/4I`, `GH/GN`, `1E/2E/4E`, `XT/XY/XI`, `1A/2A/4A`, `1C/2C/4C`, `NX`, `1N/2N/4N`, `VNA/VNT/VNO/VNR/VNW/VND`). 기존 SEIKO 코드 `S·D·CX` 10행은 다른 제품 행이라 그대로 추가.
  - 공식 키 `SEIKO JP spec|SEIKO|<제품명>|<mark>` 118키 → 근거 `SEIKO JP spec (2026-12-21)`.
- **CZV 48행(신규 브랜드, 고유 비측 코드 38종)**: **ABDO 2018 Hidden Markings p.342**(PDF 3쪽, 확인 2026-12-21) `CZV Range` 표. `b="CZV"`, `n`=제품군, `i`=굴절률(소수점 두 자리로 표기 통일), `ns=비측 코드`, `tx=이측`, `s="ABDO 2018"`.
  - 코드형 44행(Progressive Easy·Performance CU·Ultra·HDC·HDV·HDC Customised) + **기호형 4행**(Performance Long & Short Corridor 상단 블록 — 비측은 로고 기호라 코드가 아니므로 `ns:[]`·`tx:"20H/20P/20F/20M"`).
  - 공식 키 `ABDO 2018|CZV|<제품군>|<비측>` 39키(같은 제품·같은 비측 코드를 여러 굴절률이 공유) → 근거 `ABDO 2018 p.342 (CZV)`. 행 기준 48건 모두 `공식 확인`.
- **반영 결과** — `OPTICIAN_MARKINGS` 해외 10,640 → **10,806행**, `markings.js` 파일 14,523 → **14,689건**, 화면 **14,738 → 14,904건**(국내 4,098 + 해외 10,806) · 공식 확인 **1,763 → 1,929건** · 카탈로그 확인 필요 12,975 유지 · 제조사 칩 **95 → 96개**(CZV 추가) · `OPTICIAN_MARKINGS_OFFICIAL` **1,442 → 1,599키** · 공식 자료 10 → **11종**. 공급가·원가 0건.
- **`mark/index.html`** — `pu`→`posUnknown` 카드 표시(도식 대신 `제품마크 … · 위치 미기재`), `STATS.ev.seikoJp` 추가, `sourceStat` 3언어에 `SEIKO JP spec {seikoJp}`·`ABDO 2018 PDF {abdo18}(CZV p.342 포함)` 반영. 관리 숫자는 **근거 키 수가 아니라 검증된 행 수**로 세도록 변경(같은 키를 여러 굴절률 행이 공유하는 CZV 48행이 104건으로 정확히 표시됨 — 기존 출처 수치는 그대로). dataNote 문구 `공식 PDF {pdfs}종` → `공식 자료 {pdfs}종`(SEIKO JP spec은 웹 스펙 페이지).

### 4.5 제조사 정규화 (2026-12-16, PR #32)

데이터 값은 원문을 두고 **표기만** 정리합니다. 정규화는 `work/external-markings/merge.py`의 `brand_norm()` 한 곳에서 하고, 국내 유통 제조사 이름은 원문(한글) 그대로 둡니다.

1. **국내·해외 같은 제조사 짝** — 화면(`mark/index.html`의 `BRAND_PAIRS`)에서만 묶습니다. 칩 하나(`니콘 · NIKON`)로 서고, 검색은 어느 표기로 넣어도 상대편 자료까지 찾습니다(국내 자료를 `NIKON`으로, 해외 자료를 `니콘`으로 검색 가능 — v79 검증 22건).

   | 짝 | | 짝 |
   | --- | --- | --- |
   | 니콘 / NIKON | | 세이코 / SEIKO |
   | 호야 / HOYA | | 펜탁스 / PENTAX |
   | 에실로 / ESSILOR | | 토카이 / TOKAI |
   | 로덴스톡 / RODENSTOCK | | 소모 / SOMO OPTICAL |
   | 자이스 / CARL ZEISS (계획에 없던 짝 — 같은 회사명이라 함께 묶음) | | |

2. **법인 접미사·표기 차이 정리** — `Inc.` `Ltd.` `LLC` `Company` 등을 떼고 같은 회사로 묶었습니다(18묶음 · 5,353행). 대표 사례: `Rite-Style Optical Company Inc`/`Rite-Style Optical Company, Inc.`/`Rite-Style Optical` → `Rite-Style Optical`, `Robertson Optical Laboratories, Inc.`/`Robertson Optical` → `Robertson Optical Laboratories`, `KBco Inc`/`KBco, Inc.` → `KBco`, `FEA Industries, Inc.` → `FEA Industries`, `Riverside Opticalab Ltd` → `Riverside Opticalab`, `Excelite, Inc.` → `Excelite`, `Eye Kraft Optical, Inc.` → `Eye Kraft Optical`, `Sutherlin Optical Inc` → `Sutherlin Optical`, `Vision-Ease Lens, Inc.` → `Vision Ease`, `Carl Zeiss` ↔ `CARL ZEISS`, `Novacel` ↔ `NOVACEL`, `Shamir Insight Inc.` → `SHAMIR`, `Hoya Vision Care - Dallas`/`Vision Care - Dallas` → `HOYA`, `Informance par Rodenstock`/`L Rodenstock Canada` → `RODENSTOCK`.
3. **이름이 잘린 제조사 복원** — 원인은 EPIC 2020 색인(p4~9)을 회사 열 고정 폭(`x0+128~235`)으로 잘라 읽은 파서였습니다. 머리글 `Company`·`Item` 좌표로 열을 다시 나누고(`work/external-markings/patch_epic_index.py`), 회사명이 다음 줄로 넘어간 표는 이어 붙여 **493개 항목 전부의 제조사를 원문에서 다시 읽었습니다**(빈 값 8 → 중복 포함 정리 후 7행). 잘려 있던 표기 9종 38행(`of America` 9 · `Optical USA` 10 · `Optical` 3 · `Optics` 3 · `Global` 4 · `Optical Products` 6 · `Optical Industries` 1 · `Optical Canada` 1 · `Dynamics Lab/Optical` 1)이 모두 원래 제조사로 돌아갔습니다.
4. **EPIC 2020 제조사·제품명 10행 복원 (2026-12-16, PR #33)** — 색인 파서가 본문에서 머리글 낱말(`Lens`·`Name`·`Company`·`Item`)을 텍스트로 걸러 내 회사명이 잘리고(`Landon Lens` → `Landon`, `Nassau Lens Company` → `Nassau`, `Shore Lens Company` → `Shore`) 남은 `Lens …`가 제품명 앞에 붙어 있었습니다. 머리글 줄은 y좌표로 이미 걸러지므로 텍스트 조건을 없애 원문대로 되돌렸고, 바뀐 행은 정확히 10행(`Landon Lens` 6 · `Nassau Lens` 1 · `Shore Lens` 3)입니다. 이 3개 표기가 `Landon Lens`·`Nassau Lens`·`Shore Lens` 로 돌아오면서(앞뒤 둘은 Grez 행의 같은 표기와 합쳐짐) 해외 제조사 표기 74 → 71종, 화면 제조사 칩 **84 → 81개**가 됐습니다.
5. **제조사 미분류 99건 → 7건** — 99건은 ① Grez의 `IOT`(26)·`VSP`(23)가 “4자 미만은 버린다” 규칙에 걸려 빈 값이 된 49건, ② EPIC 색인 열이 잘려 회사가 빈 50건이었습니다. ①은 규칙을 고쳐 원문 표기 그대로 살렸고, ②는 위 3번으로 43건을 채웠습니다. **남은 7건은 EPIC 색인 자체에 회사 칸이 비어 있는 행**(`AO b’Active`·`AO Force 55`·`AO Pro 15`·`AO Pro 16`·`TruVision`·`TruVision Omni`·`TruVision Technica`)이라 **값을 지어내지 않고 빈 값으로 두고**, 화면에 `제조사 미상` 칩(7건)으로 드러냅니다.

---

## 5. 검증 원칙 (추측 데이터 금지)

1. **확인되지 않은 값은 만들지 않습니다.** 빈 값은 `미기재`/`-` 그대로 둡니다. 그럴듯한 수치로 채우지 않습니다.
2. **출처 없는 승격 금지.** `공식 확인` 으로 올릴 때는 커밋·PR 본문에 `카탈로그명 / 연도 / 페이지(또는 항목) / 확인자` 를 적습니다.
3. **한 번에 한 제품군.** 대량 승격은 대조표(스프레드시트)를 먼저 만들고, 표를 근거로 일괄 반영합니다.
4. **값이 충돌하면 원문 우선.** 엑셀 원문과 카탈로그가 다르면 둘 다 기록하고, `공식 확인` 은 카탈로그 값에만 붙입니다. 원문 값을 지우지 않습니다.
5. **숫자 표기 통일**: 굴절률은 소수점 두 자리 문자열(`1.60`), MFH는 숫자 문자열(`14`), 누진대는 `-`(없음) 또는 숫자.
6. **개인정보 없음**: 공개 저장소입니다. 카탈로그 사진에 손님 이름·연락처가 찍혀 있으면 올리지 않습니다.

### 5.1 업계 기준 문서 대조 (2026-12-16)

- **TVC Lens Marking Guidelines v2.0**(2014-06, 2021 재배포, 7쪽) §4.1 — 누진렌즈 영구 각인의 기준: ① 정렬 기준 각인 두 개가 **34mm ±0.5mm** 간격으로 PRP 높이에 있을 것 ② **ADD는 이측(temporal) 정렬 각인 바로 아래** ③ **제조사·공급사·상표 표시는 비측(nasal) 정렬 각인 바로 아래**(또는 알아볼 수 있는 정렬 각인 자체) ④ PRP 중심 **30mm 배제 영역(Exclusion Zone)** 안에는 시기능을 해칠 영구 각인을 넣지 말 것. §4.3 — 보상 도수가 적용된 경우 이측 ADD 옆에 `^` 표시.
  - `/mark/` 의 스키마와 맞는 부분: `ns`(비측) = 제조사·제품·굴절률 코드, `tx`(이측) = `20`·`ADD` 같은 가산도수 자리 → 카드의 `비측`/`이측` 표기가 이 기준과 같은 방향입니다.
- **TVC Lens Description Standard v2.3**(2025-12, 28쪽) — PRP/LRP/NRP 등 기준점 용어의 정의(§2.1.6.4: PRP는 34mm 각인 사이 중점). 우리 스키마의 `f`(MFH)는 **제조사 권장 최소 피팅 높이**이고, OptoGrid의 `fitting_cross_mm`처럼 PRP·피팅크로스에서 잰 거리와는 다른 값이라는 구분을 그대로 유지합니다.
- 두 문서는 **배치·용어 기준**일 뿐 제품별 각인표가 아니므로, 이 문서들만으로 `공식 확인` 승격하지 않습니다.

### 5.2 Rodenstock 2026 대조 결과 — 구조 검증만, 승격 0

- Tips & Technology 2026 §7.5(7-30~7-32)에 적힌 구조: **기능 각인 = 기본곡선 2자리 + 굴절률 + (제품별) 주문코드 3자리**, 이측 = 가산도수. 그림 예시는 `65 60`(기본곡선 65 / 1.60), 주문코드 `I9F`(Impression B.I.G. EXACT Sensitive)·`IAE`(Impression B.I.G. NORM)·`J2K`(MyCon 2).
- 비교 결과(`work/kkabi-mark-v3/rodenstock_structure.json`): Rodenstock 1,155행 중 **1,075행이 `기본곡선(2자리) + 굴절률` 형식과 일치**(예: `65 60` ↔ 1.60). 형식이 다른 40행(광물 `46 L`·`H 90 7` 같은 전용 표기), 굴절률 미기재 2행, 빈 각인 33행, 굴절률과 숫자가 맞지 않는 5행(`16 * 22` · `46 L` · `48 L` · `55 5`)은 **매장 확인 대상**으로 기록만 했습니다.
- **제품별 각인표가 PDF에 없으므로 Rodenstock 행은 `공식 확인` 으로 올리지 않았습니다.** 주문코드 3자리(I9F·IAE·J2K)는 그림 설명용 예시이지 제품별 값이 아닙니다.

### 5.3 디오안경렌즈(`diolens.co.kr`) 각인 찾기 대조 (2026-12-16)

- 공개 페이지 `https://www.diolens.co.kr/find-the-lens-engraving-mark/` 는 검색할 때 **`/wp-content/uploads/data.xlsx`**(렌즈 이름·각인마크 256행)를 내려받아 브라우저에서 찾습니다. 이 표를 그대로 받아 국내 `디오` 124행과 대조했습니다.
- 결과: **124행 중 106행의 각인 코드가 공식 표에 있음**(46개 코드 중 40개). 제품명 계열도 일치(예: `DKK` → DIO KIDS mid-index, `FPK` → DIO FatiFree-plus mid-index).
- **공식 표에 없는 18행**: `WISEN` 6개 코드(`D2K`·`D2M`·`D2H`·`D2U`·`TPW`·`T7W`) × 3개 도수 — 공식 각인 찾기에는 WISEN 계열이 올라와 있지 않습니다.
- **굴절률이 다른 4행**: `OPTIMA 1.50` 의 `DOM` 을 공식 표는 `DIO Optima 1.60` 으로 적고 있습니다. 엑셀 원문을 지우지 않고 이 문서에만 충돌을 기록합니다.
- 대조 결과 JSON: `work/kkabi-mark-v3/diolens_compare.json`. 각인 찾기 페이지는 공개(로그인 불필요)이며, 표를 내려받는 데만 브라우저가 필요했습니다.

---

## 6. 알려진 개선 후보 (`/mark/` 화면)

| 항목 | 지금 상태 | 방향 |
| --- | --- | --- |
| 도형 패드 건수 표시 | ✅ 완료(v78) — 건수와 기호 검색이 같은 함수(`symHit`, 각인 필드) 사용, 버튼 숫자 = 결과 건수<br>✅ 완료(v79) — **검색어가 있을 때는 그 결과와의 교집합**을 세고, 기호 토큰은 검색어에 섞여 있어도 `markHay`에서만 찾는다 | — |
| 제조사 칩 국내·해외 짝 | ✅ 완료(v79) — 데이터는 원문 표기 그대로, 화면에서만 `니콘 · NIKON`처럼 한 칩으로 묶고 어느 표기로 검색해도 상대편 자료까지 찾는다 | — |
| 제조사 미상 행 | ✅ 완료(v79) — 빈 제조사 7건을 `제조사 미상` 칩으로 노출(전체 칩 숫자 = 실제 건수) | 원문에 회사가 생기면 채운다 |
| 정렬 | ✅ 완료(v78) — 각인 코드 일치 120 / 각인 필드 포함 70 > 제품명 50 > 제조사 45, 같은 등급 안에서 국내 유통 우선(해외끼리는 공식 확인 먼저) | — |
| 굴절률 필터 | ✅ 완료(v78) — `1.50 ≤1.505` · `1.53 ≤1.535` · `1.55~1.60 ≤1.62` · `1.67 ≤1.71` · `1.74+` | — |
| MFH 필터 | 14 이하 / 15~18 / 19 이상 / 미기재 | 유지 |
| 후보 비교 화면 | 없음(카드 단위) | Muse 제안 — 같은 각인 후보를 나란히 보기 |
| 해외 2차 DB 표기 정리 | Grez 원문의 서술형 각인(`Symbole BBGR Anateo Plus`)이 그대로 노출 | 원문 유지 원칙 안에서 표시 방법만 개선 검토 |

- 화면을 고치면 `sw.js` 의 `CACHE` 버전을 올려야 매장 기기에 새 화면이 뜹니다(문서만 고칠 때는 올리지 않음).

---

## 7. 작업 흐름

```
① 수집 대상 정하기 (이 문서 §3)
② 근거 자료 확보 (사용자 실물/PDF · 까바 해외 공개 자료)
③ 대조표 작성 (제조사 · 제품명 · 굴절률 · 비측 · 이측 · 누진대 · MFH · 출처)
④ 데이터 반영 (mark/markings.js — 형식별 §4.1 / §4.2)
⑤ 승격 (OFFICIAL_VERIFIED 키 — §4.4)
⑥ 검증: 390×844 · 1440×900 × KO/EN/中文 가로 넘침 0 · 콘솔 오류 0 · 검색 회귀
⑦ sw.js 캐시 버전 상향 → PR → 검수 → main 병합 → 라이브 확인
⑧ AI/CHANGELOG.md 기록 (건수 변화·승격 건수·근거)
```

### 체크리스트 (PR 본문에 붙여 쓰기)

- [ ] 수집/수정 건수와 출처
- [ ] `공식 확인` 승격 건수와 근거(카탈로그명·연도·페이지)
- [ ] `-`/빈 값 표기를 임의로 채우지 않았는가
- [ ] 390×844 / 1440×900 가로 넘침 0px, 콘솔·페이지 오류 0건
- [ ] KO/EN/中文 라벨 누락 없음
- [ ] `sw.js` 캐시 버전 상향(코드 변경 시)
- [ ] `AI/CHANGELOG.md` 기록

---

## 8. 참고

- 데이터 원본(국내): `누진렌즈 마크자료 검색.xlsx` → `누진마크 전체`(2026-12-15 재수신분)
- 해외: Clic-Optic 공개 카탈로그 수집분(`work/clic-optic/markings.json`, 2차 DB 5,420건 · 2026-12-16 13:55 수집) + 해외 6종 병합본(`work/external-markings/merged_external.json` 5,135건 — 수집 방법·한계는 같은 폴더 `README.md`)
- 데이터 재생성: `work/kkabi-mark-v5/build_markings_v5.py`(v80 → v81 · 국내 리터럴 무변경 재사용 · Clic-Optic 5,420건 병합 · 제조사 정규화 · `MyCon 2` 4건 접기 · 승격 키 그대로). 이전 v78 생성 스크립트는 `work/kkabi-mark-v2/build_markings_v2.py`. 2026-12-21 SEIKO JP·CZV 166행은 `work/mark-pr55/build_data.py`, 검증은 `work/mark-pr55/verify.py`(로컬 69검사·라이브 별도).
- 해외 병합 재현: `work/external-markings/parse_epic.py` → `patch_epic_index.py`(EPIC 색인 열 재파싱) → `parse_abdo2020.py`(ABDO 2020 Zeiss) → `merge.py`(제조사 정규화 · ABDO 2020 소스 · 중복 접기) → `merged_external.json`
- 화면 검증 스크립트: `work/kkabi-mark-v5/verify.py`(151검사 — 데이터 불변식, 뷰포트×언어 넘침·오류·외부 요청, Clic-Optic 신규 제조사 15곳·고유 코드, 중복 접기, 도형 패드 교집합, 필터, 제조사 짝 9종 양방향, 제조사 미상 7건, 공식 확인 697, 호야 카탈로그 유지, 회귀 검색), 스크린샷 `work/kkabi-mark-v5-shots/`(`mark-v81-{mobile-390,desktop-1440}-{ko,en,zh}.png`, `mark-v81-mobile-390-ko-{top,pad,brandchips,clic-card,filter}.png`). v80 검증은 `work/kkabi-mark-v4/verify.py`(127검사), v79는 `work/kkabi-mark-v3/verify.py`(66검사), v78은 `work/kkabi-mark-v2/verify.py`(109검사).
- 자료 파일(저장소 밖): `work/mark-sources/`(ABDO 2020 `abdo2020-New-Engravings-April.pdf` · Rodenstock `rodenstock2026.pdf` · TVC v2.0·v2.3, 2026-12-16 내려받음), 대조 결과 JSON `work/kkabi-mark-v3/{rodenstock_structure,diolens_compare}.json`
- 관련 문서: `AI/MASTER.md`, `AI/TECHNICAL.md`, `AI/UX.md`, `AI/CHANGELOG.md`(2026-12-15 `/mark/` 신규 항목)
