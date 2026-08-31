# 서울통신원 AI리터러시 교육보드

서울시 매력일자리 찾아가는 교육 과정에서 사용하는 P01~P08 실습 작업 보드입니다.

## 구성

- 정적 교육보드: `index.html`
- 실습 매핑: `content-map.json`
- 실습자료: `assets/data/`의 XLSX 8개
- 교안 장표: `assets/slides/`의 PNG 21개
- 공용 게시물 API: `netlify/functions/posts.js`
- 저장소: Netlify Blobs의 과정 전용 site-wide store

## 배포

1. 이 폴더를 GitHub 저장소의 루트에 올립니다.
2. Netlify에서 GitHub 저장소를 새 프로젝트로 연결합니다.
3. Production branch는 `main`으로 설정합니다.
4. `netlify.toml`의 build command와 publish/functions 경로를 그대로 사용합니다.
5. 배포 후 `DEPLOYMENT_CHECKLIST.md` 순서로 실제 URL을 검증합니다.

로컬 무결성 검사는 `npm run verify`로 실행합니다.

## 운영 원칙

- 실제 개인정보·고객정보·기밀정보를 게시하거나 AI에 입력하지 않습니다.
- 새 과정은 별도 Site·Storage·URL로 배포합니다.
- 실습 수, PPT 실습 수, 데이터 수, 사이트 열 수를 일치시킵니다.
- 게시물은 파일 업로드가 아니라 텍스트와 결과 링크만 저장합니다.

