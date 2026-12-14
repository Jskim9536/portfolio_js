# SNS 글 블로그 이전 기록

이전일: 2026-12-14 (Asia/Seoul)

## 범위

- LinkedIn: 직접 작성한 글 16편. 타인 글의 단순 재공유 3편은 제외했다. 타인 글에 본인 의견을 덧붙인 게시물은 본인 문장만 옮겼다.
- Instagram: 프로필 게시물 수는 29개였으나 그리드와 게시글 탐색에서 실제 접근 가능한 글은 24개였다. 24개 모두 본문을 읽고 옮겼으며 나머지 5개는 확인되지 않았다. 비공개·보관·릴스 여부를 추정하지 않는다.
- 총 40편의 제목·설명·본문을 MDX로 추가했다. 원문의 해시태그는 주제 태그로 정리했다. 문단·소제목·불릿·맞춤법을 다듬었다.
- 제목·본문과 함께 확인한 SNS 원본 이미지 36개(LinkedIn 12개·Instagram 24개)를 로컬에 보관하고 대표 이미지와 썸네일로 연결했다. 원본 이미지가 없는 LinkedIn 글 4편은 텍스트 형태로 유지했다. 사용자 요청으로 글 하단 이전 안내 문구와 원문 링크는 제거했으며 출처는 frontmatter와 이 문서에 보관한다.

## 날짜와 정렬

- Instagram: 렌더링된 time의 datetime을 한국 시각으로 변환했다. 마지막 새해 글은 화면에 표시된 2023-01-01만 사용했다.
- LinkedIn: 화면은 2w·1mo 등 상대 시간만 표시했고 절대 날짜 메타데이터는 없었다. 본인 글의 View analytics 링크에서 관찰한 activity ID의 상위 타임스탬프를 `(int(id) >> 22)` 밀리초로 해석해 한국 시각으로 변환했다. 이는 화면에서 절대 발행일을 직접 확인한 값과 구분되는 파생값이다. 원문 ID와 sourceDateMethod를 각 파일에 남겼다.
- publishedAt은 한국 날짜, publishedTime은 확보한 한국 시각(+09:00)이다. 같은 날짜도 시각 내림차순으로 정렬한다. 시각이 없는 글은 해당 날짜 00:00으로 정렬한다.
- 목록·홈 최근 글·RSS 모두 같은 최신순 로더를 사용한다.

## 원문 보존 방식

- 사용자 요청에 따라 LinkedIn 16편과 Instagram 24편의 본문을 다시 읽고, 재구성본을 원문 전체로 교체했다. 제목·설명·태그는 블로그 목록용으로 유지했다.
- 문장·숫자·이모지·해시태그를 보존했다. 원문에서 벗어나는 소제목·안내·사실 보정 문장을 추가하지 않았다. 원문 자체의 주장과 도서 인용도 그대로 유지했다.
- 브라우저에서 확보한 원문과 저장한 본문 40편의 공백을 제외한 문자 전체를 대조했다. 줄 끝 공백·NBSP·Unicode 줄 구분자는 일반 공백/줄바꿈으로 정리했다.
- `bodyFormat: "plain"`은 원문을 React 텍스트로 출력해 특수문자가 MDX 코드나 제목으로 해석되지 않도록 한다. 일반 새 글은 기존 MDX를 계속 사용할 수 있다.
- 원문 본문과 첨부 대표 이미지는 사이트 내부에서 제공한다. SNS 원문을 보러 가야 읽을 수 있는 안내나 버튼은 제공하지 않는다. 출처는 내부 frontmatter와 아래 이전 기록에만 보관한다.

## 글 목록

| Date | Title | File | Source |
| --- | --- | --- | --- |
| 2026-11-26 | AI 시대, 인간에게 남는 것은 의지다 | content/blog/human-will-in-the-ai-era.mdx | [LinkedIn](https://www.linkedin.com/feed/update/urn:li:activity:7531371959293554688/) |
| 2026-11-05 | AI 콜센터에서 제품 개선까지 | content/blog/ai-call-center-to-product-feedback.mdx | [LinkedIn](https://www.linkedin.com/feed/update/urn:li:activity:7524108095703171072/) |
| 2026-10-17 | 진짜 일은 결과를 만드는 것이다 | content/blog/outcomes-over-activities.mdx | [LinkedIn](https://www.linkedin.com/feed/update/urn:li:activity:7517217556252860417/) |
| 2026-07-24 | 충전기를 꾸미는 경험을 2주 만에 만들다 | content/blog/evar-sticker-studio-launch.mdx | [LinkedIn](https://www.linkedin.com/feed/update/urn:li:activity:7486346872522055680/) |
| 2026-07-01 | AI 시대의 역량은 일의 구조에서 쌓인다 | content/blog/skills-for-working-with-ai.mdx | [LinkedIn](https://www.linkedin.com/feed/update/urn:li:activity:7477744860473622529/) |
| 2026-06-22 | AI 도입은 복리다 | content/blog/ai-adoption-compounds.mdx | [LinkedIn](https://www.linkedin.com/feed/update/urn:li:activity:7474831072187297793/) |
| 2026-06-01 | 좋은 의사결정은 시스템이다 | content/blog/seven-steps-for-better-decisions.mdx | [LinkedIn](https://www.linkedin.com/feed/update/urn:li:activity:7467224488875560960/) |
| 2026-05-27 | AI를 붙이지 말고, 일의 흐름을 바꾸자 | content/blog/redesigning-work-with-ai-dlc.mdx | [LinkedIn](https://www.linkedin.com/feed/update/urn:li:activity:7465404048159125504/) |
| 2026-05-13 | 좋은 업무 시스템은 정보를 옮기지 않는다 | content/blog/shared-source-better-work-systems.mdx | [LinkedIn](https://www.linkedin.com/feed/update/urn:li:activity:7459995697669464064/) |
| 2026-04-29 | EVAR 합류 3개월, 제품이 시장에 닿도록 | content/blog/three-months-at-evar.mdx | [LinkedIn](https://www.linkedin.com/feed/update/urn:li:activity:7455264014512705537/) |
| 2026-04-15 | 마지막 경쟁력은 욕망과 추진력이다 | content/blog/desire-will-and-drive.mdx | [LinkedIn](https://www.linkedin.com/feed/update/urn:li:activity:7449842693834190848/) |
| 2026-04-09 | M1 Max로 로컬 LLM을 돌려봤다 | content/blog/local-gemma-on-m1-max.mdx | [LinkedIn](https://www.linkedin.com/feed/update/urn:li:activity:7448007354421321728/) |
| 2026-04-07 | 이게 될까보다, 어떻게 만들까 | content/blog/small-automations-with-claude-code.mdx | [LinkedIn](https://www.linkedin.com/feed/update/urn:li:activity:7447275237148327936/) |
| 2026-04-07 | 뾰족한 기획력은 질문에서 시작된다 | content/blog/planning-starts-with-questions.mdx | [LinkedIn](https://www.linkedin.com/feed/update/urn:li:activity:7446947053370335233/) |
| 2026-04-05 | 홈페이지를 배포하는 데 1.5시간 | content/blog/portfolio-in-ninety-minutes.mdx | [LinkedIn](https://www.linkedin.com/feed/update/urn:li:activity:7446535661337157632/) |
| 2025-12-18 | 로레알과의 협업, 그리고 COMEUP 무대 | content/blog/loreal-bigbang-comeup-2025.mdx | [LinkedIn](https://www.linkedin.com/feed/update/urn:li:activity:7407405492622286850/) |
| 2024-02-19 | 경영은 결국 의지다 | content/blog/management-is-will.mdx | [Instagram](https://www.instagram.com/p/C3fpJe5Rns1/) |
| 2023-11-22 | 나는 왜 설득당했을까 | content/blog/understanding-persuasion.mdx | [Instagram](https://www.instagram.com/p/Cz6bIfMxuIj/) |
| 2023-11-11 | 잘하기 전에, 옳은 일인지 묻자 | content/blog/effectiveness-before-efficiency.mdx | [Instagram](https://www.instagram.com/p/CzfqYBjRbn2/) |
| 2023-07-04 | 브랜드는 관계의 총합이다 | content/blog/branding-is-a-relationship.mdx | [Instagram](https://www.instagram.com/p/CuR2ckXRA-N/) |
| 2023-06-30 | 길을 아는 것과 걷는 것은 다르다 | content/blog/knowing-the-path-and-walking-it.mdx | [Instagram](https://www.instagram.com/p/CuHhIbNSTth/) |
| 2023-05-11 | 창업의 출발점은 낙관이다 | content/blog/optimism-and-confidence.mdx | [Instagram](https://www.instagram.com/p/CsER52jS6YX/) |
| 2023-05-09 | 받은 것보다 더 큰 가치를 만들자 | content/blog/entrepreneurship-and-responsibility.mdx | [Instagram](https://www.instagram.com/p/CsBDPkjLPsI/) |
| 2023-04-05 | 가장 좋은 소비는 오래 쓰는 것 | content/blog/buy-less-use-longer.mdx | [Instagram](https://www.instagram.com/p/Cqo-MRPPHHF/) |
| 2023-03-30 | 트렌드 속에서 내 소리를 찾는 법 | content/blog/finding-your-own-sound.mdx | [Instagram](https://www.instagram.com/p/CqaP1RFSb4g/) |
| 2023-03-24 | 러쉬는 왜 비누를 고기처럼 팔까 | content/blog/lush-and-the-butcher-shop.mdx | [Instagram](https://www.instagram.com/p/CqKDPKerGpE/) |
| 2023-03-23 | 비즈니스도 예술이 될 수 있을까 | content/blog/business-as-a-creative-practice.mdx | [Instagram](https://www.instagram.com/p/CqH91zzLTii/) |
| 2023-03-21 | 애플페이 상륙, 지갑을 놓고 나갈까 | content/blog/apple-pay-korea-first-day.mdx | [Instagram](https://www.instagram.com/p/CqCE4tAP5k0/) |
| 2023-03-18 | 그냥 하기 전에, 방향부터 | content/blog/direction-before-action.mdx | [Instagram](https://www.instagram.com/p/Cp625PKLLBC/) |
| 2023-03-12 | 깨달음은 결과보다 과정에 있다 | content/blog/beginners-mind.mdx | [Instagram](https://www.instagram.com/p/Cpr2Bcfvosl/) |
| 2023-03-09 | 효율의 다음은 회복력이다 | content/blog/from-efficiency-to-resilience.mdx | [Instagram](https://www.instagram.com/p/CpjQ0Q_JDNv/) |
| 2023-02-28 | 돈보다 오래 남을 것을 만들자 | content/blog/build-something-you-believe-in.mdx | [Instagram](https://www.instagram.com/p/CpK7MPvPsnR/) |
| 2023-02-23 | 스프린트는 밤새 달리는 일이 아니다 | content/blog/sprint-is-not-an-all-nighter.mdx | [Instagram](https://www.instagram.com/p/Co-KGgDP3cO/) |
| 2023-02-15 | Think different, 무엇을 다르게 볼까 | content/blog/think-different-and-first-principles.mdx | [Instagram](https://www.instagram.com/p/CoqaultPYF2/) |
| 2023-02-10 | 고정관념을 깨준 앨범, 뽕 | content/blog/discovering-250-ppong.mdx | [Instagram](https://www.instagram.com/p/Codrc9HvQlv/) |
| 2023-02-10 | 잘 만들기 전에, 만들 가치부터 | content/blog/worth-building-first.mdx | [Instagram](https://www.instagram.com/p/CocwjuZvE1W/) |
| 2023-01-27 | 창업자에게 따뜻한 한 끼란 | content/blog/a-warm-meal-for-founders.mdx | [Instagram](https://www.instagram.com/p/Cn4lfBIJNam/) |
| 2023-01-16 | 나는 사업을 하나, 시간을 파나 | content/blog/business-beyond-selling-time.mdx | [Instagram](https://www.instagram.com/p/CncYrZDLwiK/) |
| 2023-01-05 | 제품은 만들었는데, 왜 안 쓸까 | content/blog/customer-development-before-product.mdx | [Instagram](https://www.instagram.com/p/CnA55o_PQ_P/) |
| 2023-01-01 | 나만의 것을 만드는 한 해 | content/blog/a-year-to-build-my-own.mdx | [Instagram](https://www.instagram.com/p/Cm1suqPNxk-/) |
