# (주)경원상사 홈페이지

(주)경원상사 홈페이지 리디자인. 빌드 과정 없는 정적 사이트(HTML/CSS/JS)입니다.

- `index.html` / `en.html`: 국문·영문 페이지의 HTML 본문 (스크롤 애니메이션은 GSAP, Lenis를 CDN으로 불러옵니다)
- `css/`: 스타일을 섹션·기능별로 나눈 파일 (국·영문 공용). 번호 순서대로 불러오니 순서를 바꾸지 마세요.
  - 예: `08-history.css` 연혁, `12-location-footer.css` 찾아오시는 길·푸터, `17-cert-cards.css` 인증 마크 카드
- `js/site/`: 사이트 기능별 스크립트
  - `text-ko.js` / `text-en.js`: 생산제품·부서·연혁 문구 (국문·영문, 연혁 내용 수정은 여기서)
  - `core.js` 공통 도우미, `products.js` 생산제품, `org-chart.js` 조직도, `history.js` 연혁, `cert-dialog.js`·`cert-tilt.js` 인증, `factory.js` 공장 사진·설비 표, `header-menu.js` 메뉴·주소 복사, `cursor.js` 커서, `canvas.js` 배경 캔버스·영상, `scroll.js` 스크롤 동작, `animations.js` GSAP 애니메이션
- `js/`: 뉴스(Supabase), 관리자 버튼, 양말 리빌, 찾아오시는 길 탭
- `images/`: 대표 사진, 서명, 인증서 이미지

CSS·JS 파일을 고친 뒤에는 `index.html`·`en.html`의 `?v=` 값을 바꿔야 방문자 브라우저에 바로 반영됩니다.

모든 경로가 상대 경로라 GitHub Pages의 `/kyungwontrade/` 경로에서도 그대로 동작합니다.
GitHub Pages: Settings → Pages → Branch `main` / `(root)` 선택.

## 뉴스 관리 (Supabase)

PRESS > 뉴스는 Supabase `news` 테이블에서 읽어 옵니다. 관리자 페이지: `/admin/`

처음 한 번 설정:
1. Supabase 대시보드 > SQL Editor 에서 `supabase/setup.sql` 전체 실행 (테이블, 권한, 이미지 저장소, 기존 뉴스 12건)
2. Authentication > Users > Add user 로 관리자 계정 생성 후, `setup.sql` 맨 아래 8) 의 SQL로 관리자 등록
3. Authentication > Sign In / Providers 에서 "Allow new users to sign up" 끄기
4. `js/supabase-config.js` 에 Project URL 과 publishable(anon) key 입력 (입력 완료)

관리자 허용 IP 변경: Table Editor > `admin_ips` 표에서 IP 수정·추가 (현재 61.73.77.236, 1.217.102.90).
글쓰기·수정·삭제는 서버(DB 권한)에서 "등록된 관리자 계정 + 허용 IP" 둘 다 맞을 때만 됩니다.
