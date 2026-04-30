# Ashley Redesign

애슐리(Ashley) 웹사이트를 리디자인한 학습용 개인 프로젝트입니다.

## 페이지 구성

- `index.html` — 메인 (배너, 타입 소개, 메뉴 슬라이드, 오피셜)
- `story.html` — 브랜드 스토리
- `menu.html` — 메뉴 소개

## 기술 스택

- HTML5 / CSS3
- Vanilla JavaScript
- 반응형 웹 (모바일 768px / 태블릿 1280px 브레이크포인트)

## 구조

```
ashley/
├── components/
│   ├── header.html   # 공통 헤더 + 모바일 메뉴
│   └── footer.html   # 공통 푸터
├── css/
│   ├── common.css    # 공통 스타일 (헤더, 푸터, 반응형)
│   ├── layout.css    # index 전용
│   ├── story.css     # story 전용
│   └── menu.css      # menu 전용
├── js/
│   ├── components.js # 헤더/푸터 동적 로드
│   └── main.js       # 슬라이드 인터랙션
└── img/
```

## 실행 방법

로컬에서 `file://`로 직접 열면 `fetch()` CORS 오류가 발생하므로 로컬 서버를 실행해야합니다.

```bash
npx serve .
# 또는 VS Code Live Server 확장 사용
```

## 라이센스

코드는 [MIT License](LICENSE) 적용.

이 프로젝트는 학습 목적으로만 제작된 비상업적 개인 프로젝트입니다.

- 원본 웹사이트 및 콘텐츠(로고, 이미지, 텍스트 등)의 저작권은 **㈜이랜드파크** 에 있습니다.
- 이 저장소는 영리 목적으로 사용하지 않으며, 공식 애슐리(Ashley)와 무관합니다.
- 저작권 문제가 있을 경우 즉시 삭제 조치합니다.
