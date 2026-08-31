# 배포 및 재개 체크리스트

## 고정 정보

- GitHub 계정: `sayji99-design`
- 권장 저장소: `seoul-ai-literacy-board`
- Production branch: `main`
- Netlify publish directory: `.`
- Netlify functions directory: `netlify/functions`
- API route: `/api/posts`
- 게시 저장: Netlify Blobs / `training-board-posts`
- 과정 namespace: `seoul-translator-ai-literacy-20260831`

## 현재 체크포인트

- [x] 최종 배포 ZIP 구조 확인
- [x] P01~P08, XLSX 8개, 장표 21개 확인
- [x] GitHub 계정 연결 확인
- [x] Netlify 연결 완료
- [x] 자동 무결성 검사 추가
- [ ] GitHub에 빈 `seoul-ai-literacy-board` 저장소 생성
- [ ] 이 폴더 전체를 `main`에 초기 커밋
- [ ] Netlify 프로젝트 생성 및 GitHub 저장소 연결
- [ ] Production deploy 성공 확인
- [ ] 실제 URL QA
- [ ] 테스트 커밋으로 자동 재배포 확인

## 실제 URL QA

- [ ] P01~P08 바로가기
- [ ] XLSX 8개 다운로드
- [ ] 장표 이미지 21개 표시 및 확대
- [ ] 프롬프트 복사
- [ ] 게시물 작성
- [ ] 다른 브라우저에서 게시물 조회
- [ ] 검색
- [ ] 새로고침 후 게시물 유지
- [ ] 모바일 레이아웃
- [ ] 응답 헤더의 `X-Robots-Tag: noindex, nofollow`

## 완료 기준

사이트 수정 → GitHub `main` 커밋 → Netlify 자동 build/deploy → 기존 production URL 자동 갱신이 실제로 확인되어야 완료입니다.

