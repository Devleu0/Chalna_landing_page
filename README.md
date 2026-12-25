# 찰나 (CHALNA) 랜딩 페이지

감속 검술 VR 액션 게임 **찰나**의 소개 페이지. 빌드 도구 없는 정적 사이트(HTML + CSS + ES Modules).

## 실행

```bash
python3 -m http.server 8080   # 저장소 루트에서, http://localhost:8080
```

ES Modules를 쓰므로 `file://`이 아닌 HTTP 서버로 열어야 합니다.

## 구조

```
index.html               마크업 골격
css/base.css             색·글꼴 토큰, 리셋
css/layout.css           섹션, 내비, 히어로, 그리드
css/components.css       카드, 플레이어, 비교 슬라이더, 표 등
js/main.js               모듈 조립
js/data/content.js       ★ 문구·목록 데이터
js/lib/dom.js            DOM 헬퍼
js/sections/render.js    카드·목록 렌더링
js/sections/media.js     영상 플레이어, 비교 슬라이더, 갤러리
js/sections/controls.js  PC/VR 조작표 전환
js/sections/ui.js        내비, 등장 효과
scripts/optimize-media.sh  원본 캡처 → 웹용 변환
assets/video, assets/img   변환된 미디어
```

## 수정 가이드

| 하고 싶은 일 | 고칠 곳 |
|---|---|
| 문구·적·조작키·크레딧 | `js/data/content.js` |
| 색·글꼴 | `css/base.css`의 `:root` |
| 영상·이미지 교체 | `scripts/optimize-media.sh <원본 폴더>` 실행 후 커밋 |
| 새 섹션 | `index.html` → `js/sections/` → `css/components.css` |

## 협업 규칙

- `feature/<주제>` 브랜치 → PR → 리뷰 후 병합
- 내용(data), 표현(css), 동작(sections)을 섞지 않습니다.
- 개인 정보(이름, 학번, 계정 표시가 보이는 캡처)는 올리지 않습니다. 에디터 창째 녹화한 영상은 스크립트의 `EDITOR_CROP`처럼 게임 화면만 잘라 씁니다.

## 크레딧

에셋 출처와 이용 조건은 페이지 하단과 `js/data/content.js`의 `credits`에 있습니다.
