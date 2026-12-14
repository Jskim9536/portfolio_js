# MDX 블로그

사용자 선택: CMS 없이 저장소의 MDX로 글을 관리하고 Next.js에서 정적으로 생성한다. 글의 필수 정보는 제목, 설명, 발행일이며 대표 이미지와 본문 이미지는 선택이다. 헤더, 모바일 메뉴, 홈 중간 섹션에서 블로그로 진입한다.

## Approaches
- MDX + GitHub: 선택됨. 별도 서버/관리자/DB가 없고 변경 이력이 남는다. 발행과 수정에는 재배포가 필요하다.
- CMS: 사용자가 제외했다.
- 자체 관리자 + DB: 현재 목적에 불필요한 개발/운영 부담이 있어 제외했다.

## 읽기 화면
참고: https://toss.tech/article/multi-task-learning-in-finance
실측 데스크톱 본문 폭 700px, 제목 48px/60px 700, 본문 17px/27.2px 400, h2 30px/46.5px 700. 문단 위 24px 아래 8px, 불릿 항목 간 16px. 토스 전용 글꼴 대신 기존 Pretendard를 유지한다. 좁은 화면은 제목 32px와 좌우 24px 여백을 사용한다. 큰 대표 이미지를 강제하지 않는다.

## 기능과 공개 범위
/blog 목록, /blog/[slug] 본문. MDX는 content/blog에 두고 public/blog에 이미지를 둔다. 제목, 설명, 날짜를 검증하고 최신순으로 정렬한다. draft 글은 목록, 직접 URL, sitemap, RSS에서 제외한다. 실제 글 원고는 제공되지 않았으므로 임의의 개인 경험이나 인사이트를 발행하지 않는다. 초안 템플릿과 빈 상태를 제공한다.

## 검색
정적 HTML, 글별 canonical/title/description/OG, 기본 공유 이미지, BlogPosting 및 BreadcrumbList JSON-LD, sitemap.xml, robots.txt, RSS를 제공한다. 한국어 글을 존재하지 않는 영어 번역으로 연결하지 않는다. 색인·AI 인용 자체를 보장하지 않는다.
