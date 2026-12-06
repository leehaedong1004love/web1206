# Design System Specification (`Design.md`)

> **추출 대상**: 업로드 이미지 (`media_1796438829495_086791cc.jpg`) 내 프레젠테이션 템플릿 전체 시안  
> **적용 로컬 폰트**: `./부산단디고딕B.ttf` (`BusanDandiGothicB` / `부산단디고딕B`, Bold 웨이트)  
> **디자인 컨셉**: **High-Contrast Editorial Brand Deck** — 강렬한 크림슨 레드(Crimson Red), 순백(Pure White), 차콜 블랙(Charcoal Black)의 고대비 3색 구조에 지역 특화 타이틀 서체 **부산단디고딕B**의 힘 있는 조형미를 결합한 프레젠테이션 디자인 시스템

---

## 1. 핵심 디자인 원칙 (Design Principles)

1. **고대비 3색 위계 (Crimson · White · Charcoal)**  
   시각적 피로도를 낮추기 위해 전체 슬라이드의 약 80%는 깨끗한 화이트 캔버스로 여백을 확보하고, 핵심 강조·섹션 전환 슬라이드(약 15%)는 풀블리드 레드, 포인트 대비 영역(약 5%)은 차콜 블랙으로 리듬감을 부여합니다.
2. **시그니처 엣지 앵커 (Dual-Tone Edge Bar & Side Bleed)**  
   대부분의 본문 슬라이드 하단에는 **레드 + 차콜 블랙 2분할 바**를 배치하고, 좌·우 가장자리에는 화면 밖으로 빠져나가는(bleed) **수직 레드 블록 탭**을 두어 통일감과 역동성을 유지합니다.
3. **유기적 곡선 + 직선 기하학의 조화**  
   표지·마무리의 **유려한 화이트 웨이브 리본(Dynamic Wave)**으로 브랜드 감성을 전달하고, 본문 레이아웃과 데이터 카드에는 **날카로운 직각·미세 라운드(`0~6px`)**를 적용해 신뢰감 있는 비즈니스 톤을 구축합니다.
4. **넓은 여백과 비대칭 분할 (35~45% Whitespace)**  
   텍스트 밀도를 낮추고 60:40 또는 55:45 비대칭 사진·차트 분할을 적극 활용해 한눈에 핵심이 읽히도록 설계합니다.

---

## 2. 컬러 시스템 (Color Tokens)

이미지 중앙 프리뷰 영역에서 직접 추출한 실제 대표 색상 팔레트입니다.

| 역할 (Token) | Hex 코드 | RGB | 사용 용도 |
| :--- | :--- | :--- | :--- |
| **Primary Brand Red** | `#CF342B` | `rgb(207, 52, 43)` | 메인 브랜드 포인트, 강조 제목, 차트 주 계열, 하단 앵커 바(70%), 엣지 탭 |
| **Deep Crimson** | `#B91817` | `rgb(185, 24, 23)` | 풀블리드 레드 슬라이드 배경, 그라데이션 음영, 강조 도형 |
| **Muted Maroon** | `#9F3932` | `rgb(159, 57, 50)` | 어두운 레드 배경 텍스처 음영, 서브 강조 |
| **Charcoal Black** | `#272222` | `rgb(39, 34, 34)` | 메인 본문/헤드라인 텍스트, 하단 앵커 바(30%), 다크 스포트라이트 배경 |
| **Pure White Canvas** | `#FFFEFF` | `rgb(255, 254, 255)` | 기본 슬라이드 배경, 웨이브 리본, 레드 배경 위 반전 텍스트 |
| **Warm White / Cream** | `#FFFCFA` | `rgb(255, 252, 250)` | 사진·제품 배경과 자연스럽게 연결되는 소프트 화이트 영역 |
| **Soft Blush Surface** | `#F9F4F4` | `rgb(249, 244, 244)` | 연한 카드 배경, 표 교차 행(Zebra), 서브 패널 배경 |
| **Light Rose Tint** | `#F7E0E0` | `rgb(247, 224, 224)` | 배지 배경, 하이라이트 셀, 소프트 강조 박스 |
| **Soft Coral Accent** | `#D58D8C` | `rgb(213, 141, 140)` | 차트 보조 계열(2~3순위), 비활성/비교 막대 |
| **Neutral Gray Border** | `#D3CFCE` | `rgb(211, 207, 206)` | 1px 헤어라인 구분선, 표 테두리, 차트 그리드라인 |
| **Muted Caption Gray** | `#A38C8B` | `rgb(163, 140, 139)` | 각주, 출처, 보조 설명 텍스트, 축 눈금 라벨 |

### CSS 변수 및 로컬 폰트 프리셋
```css
@font-face {
  font-family: 'BusanDandiGothicB';
  src: local('부산단디고딕B'), local('BusanDandiGothicB'), url('./부산단디고딕B.ttf') format('truetype');
  font-weight: 700;
  font-style: normal;
  font-display: swap;
}

:root {
  --font-display: 'BusanDandiGothicB', '부산단디고딕B', 'Noto Sans KR', '맑은 고딕', sans-serif;
  --font-body: 'Pretendard', 'Noto Sans KR', '맑은 고딕', sans-serif;

  --brand-red: #CF342B;
  --brand-red-deep: #B91817;
  --brand-maroon: #9F3932;
  --ink-charcoal: #272222;
  --surface-white: #FFFEFF;
  --surface-warm: #FFFCFA;
  --surface-blush: #F9F4F4;
  --tint-rose: #F7E0E0;
  --accent-coral: #D58D8C;
  --border-neutral: #D3CFCE;
  --text-muted: #A38C8B;
}
```

---

## 3. 타이포그래피 (Typography)

- **제목·강조·KPI 디스플레이 서체**: **`부산단디고딕B`** (`./부산단디고딕B.ttf`, 내부 패밀리명 `BusanDandiGothicB` / `부산단디고딕B`) — 힘 있고 안정적인 고딕 볼드 조형을 표지 타이틀, 슬라이드 헤더, 섹션 제목, 대형 KPI 수치, 배지에 적용
- **본문·표·주석 서체**: 가독성이 높은 모던 산세리프 (`Pretendard`, `Noto Sans KR`, PowerPoint 호환 시 `맑은 고딕`) — `부산단디고딕B`가 볼드 전용 웨이트이므로 본문 장문은 레귤러 웨이트 산세리프와 페어링해 대비와 가독성을 극대화

| 계층 | 적용 서체 | 크기 (16:9 기준) | 굵기 (Weight) | 색상 | 행간 / 자간 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Cover Hero Title** | **`부산단디고딕B`** | `38 ~ 48pt` | Bold (`700`) | `#FFFEFF` | 행간 `1.15`, 자간 `-0.03em` |
| **Slide Main Title** | **`부산단디고딕B`** | `20 ~ 26pt` | Bold (`700`) | `#272222` 또는 `#CF342B` | 행간 `1.25`, 자간 `-0.02em` |
| **Kicker / Top Badge** | **`부산단디고딕B`** | `8.5 ~ 10pt` | Bold (`700`) | `#CF342B` | 트래킹 `+0.05em` |
| **Card / Section Header** | **`부산단디고딕B`** | `12 ~ 14pt` | Bold (`700`) | `#272222` 또는 `#CF342B` | 행간 `1.3` |
| **Hero KPI Figure** | **`부산단디고딕B`** | `26 ~ 36pt` | Bold (`700`) | `#CF342B` | 숫자·단위 강조용 |
| **Body Copy / Bullets** | `Pretendard` / `Noto Sans KR` / `맑은 고딕` | `10 ~ 12pt` | Regular / Medium (`400~500`) | `#272222` | 행간 `1.5`, 단락 간 여백 확보 |
| **Caption / Footer** | `Pretendard` / `Noto Sans KR` / `맑은 고딕` | `8 ~ 9pt` | Regular (`400`) | `#A38C8B` | 좌측 출처 / 우측 페이지 번호 |

---

## 4. 시그니처 그래픽 요소 (Signature Motifs)

1. **다이나믹 화이트 웨이브 (Sweeping Wave Ribbon)**
   - 표지 하단 1/3 지점 또는 마무리 슬라이드를 가로지르는 유선형 곡선 SVG/베지어 도형.
   - 배경(`#CF342B`~`#B91817`)과 대비되는 `#FFFEFF` 색상으로 시선을 좌측 타이틀에서 우측 핵심 이미지로 유도합니다.
2. **하단 2분할 앵커 바 (Dual-Tone Bottom Strip)**
   - 슬라이드 최하단(`height: 10~16px`)에 배치되는 2색 직사각 바.
   - 기본 비율: **좌측 `#CF342B` (70~75%) + 우측 `#272222` (25~30%)** (또는 슬라이드에 따라 반전).
3. **우측/좌측 엣지 블리드 탭 (Side Edge Tab)**
   - 슬라이드 좌측 또는 우측 외곽에 밀착된 세로형 레드 사각형(`width: 18~28px`, `height: 90~150px`).
   - 이미지 프레임이나 헤드라인 옆에 걸쳐 배치해 에디토리얼 잡지 같은 시각적 긴장감을 형성합니다.
4. **이미지 프레임 & 컷아웃**
   - 모서리는 직각(`0px`) 또는 미세 라운드(`4px`)로 유지하며, 그림자(Drop Shadow)는 배제하거나 아주 미세하게만 사용해 평면적이고 세련된 인상을 줍니다.

---

## 5. 슬라이드 레이아웃 아키텍처 (7대 레이아웃 패턴)

원본 덱에서 추출한 반복 가능한 슬라이드 유형입니다.

1. **표지 (Hero Wave Cover)**
   - 풀블리드 레드 배경 + 하단 웨이브 리본 + 좌측 상단 타이틀/부제 + 우측 오버래핑 핵심 비주얼/제품 컷아웃.
2. **비대칭 소개형 (Asymmetric 55:45 Split)**
   - 좌측 화이트 캔버스(마이크로 로고 + 굵은 타이틀 + 짧은 본문) / 우측 45% 풀하이트 이미지 + 하단 레드·블랙 바.
3. **풀블리드 레드 강조형 (Full-Bleed Crimson Showcase)**
   - 전체 배경 `#B91817`~`#CF342B`, 상단 화이트 중앙 타이틀, 하단 4개 가로형 다크/화이트 카드 또는 타임라인 배치.
4. **다단 컬럼 비교형 (3-Col / 4-Col Editorial Grid)**
   - 화이트 배경, 상단 중앙 정렬 타이틀, `#D3CFCE` 얇은 세로선으로 구획된 3~4개 컬럼. 각 컬럼 상단에 레드 리본/배지 아이콘 배치.
5. **레드-화이트 2분할 쇼케이스 (Split Block Contrast)**
   - 좌측 45% 솔리드 `#CF342B` 패널 위에 **화이트 정사각 카드 2~4개**를 띄우고, 우측 55% 화이트 영역에 대표 이미지나 핵심 설명 배치.
6. **데이터 시각화형 (Monochrome Red Chart Layouts)**
   - **원형/도넛 차트**: `#B91817` · `#CF342B` · `#D58D8C` · `#272222` 4색 제한, 우측 사진 또는 불릿 해설과 50:50 조합.
   - **가로 막대 / 비교 차트**: `#272222` vs `#CF342B` vs `#D3CFCE` 대비 막대 + 우측 원형 수치 배지.
   - **프로세스/퍼널 다이어그램**: 좌측 항목 → 중앙 레드 쉐브론 화살표(`▸`) → 우측 결과 카드.
7. **다크 스포트라이트형 (Charcoal Contrast Split)**
   - 한쪽 영역을 `#272222` 차콜 블랙으로 채워 제품·데이터를 부각하고, 반대쪽 화이트 영역에 얇은 레드 구분선과 요약을 배치.

---

## 6. 컴포넌트 & 차트 스타일 가이드

- **카드 (Cards)**: 배경 `#FFFEFF` 또는 `#F9F4F4`, 테두리 `1px solid #D3CFCE`, 모서리 `0~6px`, 상단 또는 좌측에 `3~4px` `#CF342B` 포인트 보더.
- **표 (Tables)**: 헤더 행은 `#CF342B` 또는 `#272222` 배경에 `#FFFEFF` 볼드 텍스트, 본문 행은 `#FFFEFF` / `#F9F4F4` 교차, 가로 구분선 `1px solid #D3CFCE`(세로선 최소화).
- **배지 & 태그 (Badges)**: 작은 정사각/라운드 태그(`border-radius: 2~4px`), `#CF342B` 또는 `#272222` 배경 + 흰 글씨.
- **차트 색상 우선순위**:
  1. 주 데이터 / 목표치: `#CF342B`
  2. 비교군 / 핵심 대조: `#272222`
  3. 보조 계열: `#D58D8C`
  4. 이전/기저 데이터: `#D3CFCE`

---

## 7. 적용 가이드 (HTML / PDF / PPTX)

- **`python-pptx` 구현 시**:
  - 슬라이드 규격 `13.333" × 7.5"` (16:9)
  - 타이틀·헤더·KPI·배지 폰트는 `FONT_DISPLAY = "부산단디고딕B"` (`BusanDandiGothicB`), 본문·차트 눈금·푸터는 `FONT_BODY = "맑은 고딕"` 적용 *(※ PC에 `부산단디고딕B.ttf`가 설치되어 있어야 PowerPoint에서 동일하게 렌더링됨)*
  - 모든 본문 슬라이드 최하단(`top=7.34"`, `height=0.16"`)에 `#CF342B`(`width=9.6"`) + `#272222`(`width=3.733"`) 2분할 바 고정 배치
  - 슬라이드 우측/좌측 가장자리에 `0.22"` 폭의 레드 엣지 블록을 보조 포인트로 활용
- **HTML / PDF 구현 시**:
  - 상단 `@font-face`로 `./부산단디고딕B.ttf`를 로드하고, 제목·KPI 클래스에 `font-family: var(--font-display);`, 본문·표 셀에 `font-family: var(--font-body);` 적용
  - 표지·섹션 구분용 SVG 웨이브 곡선(`path` 베지어 커브) + 12컬럼 CSS Grid 기반 60:40 / 50:50 분할 적용
  - 그림자(`box-shadow`) 대신 `1px solid #D3CFCE` 라인과 면 분할(`#CF342B` vs `#FFFEFF` vs `#272222`)로 깊이감 표현
