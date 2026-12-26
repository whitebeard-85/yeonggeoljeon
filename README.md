# 삼국지 영걸전 복각 유광판 공식 홈페이지

정적 HTML/CSS/JavaScript. 서버, 빌드 도구, 외부 라이브러리 없이 GitHub Pages로 배포할 수 있습니다.

## 로컬 확인
```powershell
python -m http.server 8080
```
브라우저에서 http://localhost:8080 를 열어 확인합니다.

## 배포
개인 계정으로 GitHub CLI 인증을 완료했다면 PowerShell에서 `powershell -ExecutionPolicy Bypass -File .\deploy.ps1` 대신 `.deploy.ps1`를 실행하거나 아래 수동 절차를 사용하세요.
1. 개인 GitHub 계정에서 새 public repository (`yeonggeoljeon`) 생성.
2. 이 폴더의 파일들을 main 브랜치에 업로드.
3. Settings → Pages → Deploy from a branch → main / (root) → Save.
4. 배포 주소 확인.

## 유지보수
- releases.js: 버전, 공식 배포 링크, 상태, 변경사항, SHA-256
- index.html: 소개, 자료실, 설치 안내, 플레이 영상 링크
- assets/hero.png: 독자적인 창작 콘셉트 아트 (실제 게임 스크린샷 아님)
- style.css: 사이트 스타일
- app.js: 모바일 내비게이션, 버전 카드, SHA-256 검사

배포 파일은 권리와 배포 가능 여부가 확인된 공식 링크만 등록합니다. 원작 데이터 혹은 실행 파일은 포함하지 않았습니다. 대용량 파일은 GitHub Releases 또는 별도 정식 배포처를 이용하세요. SHA-256 검사에서는 브라우저 메모리에 파일을 읽으므로 큰 파일은 운영체제의 certutil -hashfile 파일명 SHA256 명령을 이용할 수 있습니다.
