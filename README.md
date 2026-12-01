# overwatch-portfolio

5년차 웹 퍼블리셔 · 프론트엔드 개발자 **박성범(BAMNAMO)**의 오버워치(Overwatch 2) 메인 로비 UI 스타일 인터랙티브 포트폴리오 웹사이트입니다.

## 프로젝트 소개

일반적인 스크롤형 이력서 대신 **게임 메인 로비(100vw × 100vh)** 구조 안에 경력, 대표 프로젝트, 트러블슈팅, 기술 스택을 집약한 웹 포트폴리오입니다. 데스크톱에서는 한 화면 풀스크린 로비로 동작하며, 모바일 환경에서는 세로 스크롤 레이아웃으로 자동 전환됩니다. 또한 채용담당자가 이력서를 바로 출력·보관할 수 있도록 `@media print` 전용 화이트 A4 인쇄 모드를 함께 제공합니다.

## 주요 기능

- **오버워치 로비 2단 메뉴 & 풀-블리드 배경**
  - 좌측 메인 메뉴(`PROJECTS`, `ABOUT ME`, `TECH STACK`, `EXPERIENCE`)와 보조 메뉴(`CONTACT`, `CAREER PROFILE`, `TROUBLESHOOTING`, `PLAYER CARD`) 제공
  - 호버·활성 시 좌측 오렌지 수직 바(`#F99E1A`) 및 슬라이드 인터랙션
- **`F1` 영웅 스킬 설명창 & 슬라이드-인 패널**
  - `TECH STACK` 진입 시 오버워치 `F1` 영웅 정보창처럼 키바인드(`LMB`, `RMB`, `LSHIFT`, `E`, `Q`, `PASSIVE`) 기반 핵심 역량 카드 표시
  - `PROJECTS` 내 대표 실무 프로젝트 상세 뷰 및 4대 트러블슈팅(`문제 정의 → 원인 진단 → 해결 구현 → 성과`) 아코디언 제공
- **우측 상단 플레이어 배지 & 빠른 이력서 팝업**
  - 배틀태그 스타일 배지(`BAMNAMO · 박성범 · 5년차`) 클릭 시 핵심 지표 요약 및 PDF 인쇄 모달 오픈
- **키보드 단축키 지원**
  - `F1`: `TECH STACK` 영웅 스킬 설명창 토글
  - `1` ~ `4`: 메인 로비 메뉴 빠른 전환
  - `Enter`: `CONTACT` 패널 열기 (한글/CJK IME 조합 중 오작동 방지 가드 적용)
  - `Esc`: 열린 모달·패널 닫고 로비 복귀
- **화이트 A4 PDF 인쇄 모드 (`@media print`)**
  - 어떤 화면에서든 `PDF RESUME` 또는 `CAREER PROFILE`을 누르면 인쇄 전용 레이아웃(`PrintResumeDocument`)으로 깔끔한 A4 이력서 출력 가능
- **모던 웹 표준 적용 (`Modern Web Guidance`)**
  - 네이티브 `<dialog closedby="any">` + `showModal()` + `@starting-style` Top-Layer 트랜지션(미지원 브라우저용 Light-dismiss 및 퇴장 애니메이션 폴백 포함)
  - 표준 `scrollbar-color` / `scrollbar-width: thin` 및 `@supports not` 폴백
  - 배경 히어로 이미지 `fetchPriority="high"` 적용

## 기술 스택

- **Core:** React 19, TypeScript 5.7
- **Build & Styling:** Vite 6, Tailwind CSS v4 (`@tailwindcss/vite`)
- **Icons & Fonts:** `lucide-react`, Barlow Condensed, Chakra Petch, Pretendard

## 프로젝트 구조

```text
overwatch-portfolio/
├── index.html
├── package.json
├── public/
│   └── lobby-bg.jpg                  # 로비 배경 아트워크
└── src/
    ├── App.tsx                       # 풀스크린 로비 레이아웃 및 단축키 제어
    ├── index.css                     # 오버워치 HUD 유틸리티, Top-Layer, 인쇄 CSS
    ├── main.tsx
    ├── data/
    │   └── resumeData.ts             # 이력서·프로젝트·스킬·트러블슈팅 데이터
    └── components/
        ├── LobbyMenu.tsx             # 좌측 2단 계층 로비 메뉴
        ├── LobbyOverlayPanel.tsx     # PROJECTS / ABOUT ME / TECH STACK / EXPERIENCE / CONTACT 패널
        ├── PlayerProfileBadge.tsx    # 우상단 플레이어 배지 및 퀵 프로필 모달
        ├── BottomActionBar.tsx       # 최하단 단축키 안내 및 빠른 링크 바
        ├── NativeDialog.tsx          # 네이티브 <dialog> 래퍼 (Light-dismiss·애니메이션 폴백)
        └── PrintResumeDocument.tsx   # @media print 전용 화이트 A4 이력서
```

## 시작하기

```bash
# 의존성 설치
npm install

# 개발 서버 실행
npm run dev

# 타입 체크
npm run typecheck

# 프로덕션 빌드
npm run build

# 빌드 결과 미리보기 (기본 포트: 4173)
npm run preview
```
