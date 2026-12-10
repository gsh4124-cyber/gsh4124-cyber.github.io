# PROJECT STATUS — 계산모아 (Calculatormoa)

- 마지막 기술상태 갱신: 2026-12-10
- 저장소 역할: `gsh4124-cyber/gsh4124-cyber.github.io`의 `main`이 계산모아의 실제 코드·배포 원본. GitHub Pages가 `main`을 그대로 배포한다(빌드 단계 없음, `.nojekyll`).
- 다른 페이지 제품(랜덤뽑기·성경 읽기·DEVICE CHECKUP)은 `gsh4124-cyber/page-tools`에 있다. 운영 브라우저 확인 도구(`.github/qa/open.mjs`)도 그 저장소에 있다.
- 상위 사업구조·다음 행동의 원본은 황제 Vault와 Supabase `hwangje_ops` / project key `vibecoding`이다. 이 문서에 복제하지 않는다.

## 구조

- 계산기마다 HTML 파일 하나(`bmi.html`, `electric.html` …). 모든 페이지가 `style.css`와 `common.js`를 공유한다.
- 머리글·발자국(위치 표시)·푸터는 `common.js`가 페이지에 넣는다. 머리글을 HTML에 직접 쓰지 않는다.
- 캐시 갱신은 `style.css?v=`·`common.js?v=` 쿼리 버전으로 한다. 공유 파일을 바꾸면 모든 페이지의 버전을 함께 올린다.

## 2026-12-10 찾기·결과 화면 개선 (dbdb96b)

- `common.js`
  - `CALC_ALIASES`·`findCalcs(query)`: 별칭 검색. 예: '전세' → 중개수수료·전월세 전환.
  - `setupFinder`: 머리글의 계산기 찾기 대화상자. Enter로 첫 결과 이동, `/` 단축키.
  - `setupPeek`: 입력 뒤 결과가 화면 아래에 있으면 결과를 미리 보여 준다. 처음 열었을 때는 띄우지 않는다.
  - 최근 쓴 계산기(`RECENT_KEY`, 이 브라우저에만 저장), '함께 쓰는 계산기' 6개.
- `style.css`: 결과를 영수증 모양(지그재그 끝, 점선 행)으로 표시, 다크 모드 토큰, 홈의 계산기 목록을 한 장의 행 목록으로.
- `index.html`: 인기 계산기 바로가기, 최근 쓴 계산기 영역, 홈 검색이 `findCalcs`를 쓴다.
- 검증: 로컬 전 페이지 열람·버튼 확인, 운영 사이트 확인.

## 다음 작업자가 알아야 할 점

- 별도 CI가 없다. 바꾼 뒤에는 로컬 정적 서버로 전 페이지를 직접 열어 오류와 가로 넘침을 확인한다.
- 브라우저 캐시 때문에 옛 화면이 보일 수 있다. 확인할 때는 주소에 `?r=` 같은 쿼리를 붙인다.
