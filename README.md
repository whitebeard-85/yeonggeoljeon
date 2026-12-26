# 삼국지 군웅록 · 영걸전 복각 유광판

홈페이지: https://whitebeard-85.github.io/yeonggeoljeon/

게임 파일은 이 저장소의 [Releases](https://github.com/whitebeard-85/yeonggeoljeon/releases/latest)에 있습니다. v1.0.71까지의 지난 판은 [예전 저장소](https://github.com/whitebeard-85/sanguo-gunungrok/releases)에 있습니다.

## 관리

정적 HTML/CSS/JavaScript이고 GitHub Pages가 `main` 브랜치를 그대로 보여 줍니다.

- 새 판: Releases에 `…-windows.zip`과 `…-android.apk`를 함께 올리면 홈페이지의 내려받기 단추, 용량, SHA-256, 새 소식이 저절로 바뀝니다. 새 소식에는 배포 글의 `## 바뀐 점` 부분이 나옵니다.
- `releases.js`: GitHub에 물어보지 못할 때 쓰는 예비 정보입니다. 가끔 최신 판으로 맞춰 두면 됩니다.
- `index.html`, `style.css`, `app.js`: 홈페이지
- `updates/`: 업데이트 내역. v1.0.72까지는 `updates/history.js`에 있고, 그 뒤 판은 Releases에서 저절로 읽어 옵니다.
- `notes.js`: 배포 글을 화면에 옮기는 공용 코드
- `guide/`: 게임에 들어 있는 가이드의 온라인판
- `assets/`: 게임 그림과 화면

로컬에서 볼 때는 이 폴더에서 `python -m http.server 8080`을 실행하고 http://localhost:8080 을 엽니다.
