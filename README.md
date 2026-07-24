# COPILOT STUDIO 2026 // 종합 가이드

Microsoft Copilot Studio에 대한 2026년 기준 최신 종합 가이드입니다.
**Nintendo.com (2001)** 의 Y2K 콘솔 크롬(console-chrome) 미학을 오마주한 반응형 웹페이지 형태로 제작되었습니다.

## 🎮 라이브 데모

GitHub Pages 활성화 시:
`https://iamrudia.github.io/cp_260723/`

## 📁 파일 구조

```
cp_260723/
├── index.html          # 메인 페이지 (한국어 콘텐츠)
├── css/style.css       # Nintendo 2001 콘솔-크롬 스타일
├── js/script.js        # 반응형 네비게이션, 폴 인터랙션
└── README.md
```

## 🎨 디자인 언어

- **베벨 처리된 페리윙클 메탈 플레이트** — 페이지 = 조립된 기계
- **카본 네이비 커맨드 슬랩** (halftone 텍스처) — 상단 nav, 우측 rail, 푸터
- **웨이파인딩만을 위한 웜 컬러**: nav-gold (메뉴), amber (유틸), signal orange (진행)
- **Arial Black + 아웃라인 + 드롭 섀도우** — 박스아트 스타일 히어로 워드마크
- **날카로운 코너 + 제한된 라운딩** — 로고 필, 라디오 도트, 원형 화살표 배지만 둥글게

## 📱 반응형 브레이크포인트

| 구간 | 너비 | 변화 |
|---|---|---|
| Desktop | > 900px | 3-column (left rail / main / right rail) |
| Tablet | ≤ 900px | Right rail을 하단 2열로 이동 |
| Mobile | ≤ 720px | 단일 컬럼, nav 햄버거 토글, 좌측 탭 가로 스크롤 |

## 📚 콘텐츠 섹션

1. **Overview** — Copilot Studio 개요
2. **Agents** — 에이전트 개념 및 활용 예시
3. **Features** — 8가지 주요 기능 (그리드)
4. **M365 관계** — Extend vs Create 이원 구조
5. **Licensing** — 6가지 라이선스 옵션 (M365, Standalone, PAYG, Prepurchase, Teams, Trial)
6. **2026 Updates** — Teams 앱 sunset(6월), Generative Orchestration, Autonomous Agents, VS Code GA, Copilot Credits 통합
7. **VS Code Extension**
8. **Maker's Poll** — 인터랙티브 폴

## 🛠 기술

- Vanilla HTML / CSS / JS (프레임워크 없음)
- CSS Custom Properties로 디자인 토큰 관리
- CSS Grid + Media queries로 반응형
- `pointer: coarse` 미디어 쿼리로 터치 타겟 44px 보장

## 📄 출처

Microsoft Learn 공식 문서 기반:
- [Copilot Studio overview](https://learn.microsoft.com/microsoft-copilot-studio/fundamentals-what-is-copilot-studio)
- [Copilot Studio licensing](https://learn.microsoft.com/microsoft-copilot-studio/billing-licensing)
- [VS Code Extension](https://learn.microsoft.com/microsoft-copilot-studio/visual-studio-code-extension-overview)

디자인 크레딧: Nintendo.com (2001) 아카이브 분석
