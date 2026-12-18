# STACK (스택 타워)

한 번의 탭으로 블록을 쌓아 올리는 원버튼 아케이드 타워 게임입니다. 좌우로 움직이는 블록을 타이밍 맞춰 떨어뜨리면 겹친 만큼만 남고, 정확히 맞추면 폭이 조금 되돌아옵니다. 완전히 빗나가면 게임 오버.

![STACK thumbnail](assets/stack-tower-thumb.png)

## 플레이

**https://trade9011.github.io/stack-tower/** 에서 바로 플레이할 수 있습니다. 로컬에서는 [`index.html`](index.html)을 브라우저로 열면 됩니다. 빌드나 서버가 필요 없는 단일 HTML 파일입니다.

- 조작: 화면 클릭/탭, `Space`, `Enter`, `↑`, `↓`
- 좌측 하단 버튼으로 음소거 (설정은 브라우저에 저장)
- 최고 점수는 `localStorage`에 저장
- 배경음악과 효과음은 Web Audio API로 실시간 합성합니다. 창이 가려지면 자동으로 멈춥니다.

## 구성

| 경로 | 내용 |
| --- | --- |
| `index.html` | 게임 본체 (HTML/CSS/JS 한 파일) |
| `assets/` | 썸네일(PNG 500×500, SVG), 홍보 영상(MP4 1080×1920, 16초) |
| `promo/` | 홍보 영상을 만든 [Remotion](https://www.remotion.dev) 프로젝트 |

## 홍보 영상 다시 만들기

```bash
cd promo
npm install
npm run bgm      # public/bgm.wav 칩튠 BGM 재생성 (선택)
npm run dev      # Remotion Studio에서 미리보기
npm run render   # out/stack-tower-promo.mp4 렌더
```

알려진 문제: Remotion 4.0.523(Windows)에서 `remotion render`가 자체 임시 폴더에 번들을 만들 때 `bundle.js`가 없다며 실패했습니다. 그래서 `npm run render`는 `bundle-out/`에 먼저 번들한 뒤 그 폴더를 대상으로 렌더합니다.