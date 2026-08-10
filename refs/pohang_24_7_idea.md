요약(한줄)

POHANG 24/7: 체류형 관광 콘텐츠 공모전·발표회 랜딩 페이지 (목표: 출품 30건 / 현장참가 20명 / 홍보·등록 전환)
프로젝트 개요
프로젝트명: POHANG 24/7 - 체류형 관광 콘텐츠 공모전 & 발표회
목적: 참가자(발표자) 모집, 현장참가 유도, 행사 정보·심사 기준·제출 가이드 제공, 파일/영상 제출 접수
KPI: 출품 30건 이상, 현장 참가 20명 이상, 등록 폼 전환률 ≥ 3%
행사일: 2026-11-03 (화) 18:00
장소: 파랑뜰 2층 드림홀
주최: 몽쉘 야호 (3조+9조 통합)
제출기한: 계획서 제출 마감 2026-07-20 / 프로젝트(최종) 마감 2026-11-20
예산 요약(노출용): 총 1,200,000원 (심사위원비 1,000,000원, 홍보/인쇄 100,000원, 물품 100,000원)
참고 레퍼런스
참조 사이트(톤·구성 참고): SKT 모두의 promp.T 공모전 - SK텔레콤 뉴스룸
Hero(강렬한 카피 + CTA), 기능/혜택 카드, 케이스/예시, FAQ, 푸터 구조를 벤치마킹
정보구조(페이지 섹션)
Route: / (랜딩)
Hero (타이틀, 서브, 날짜/장소, 주요 CTA “지금 등록”, QR)
한 줄 요약(보도형 하이라이트: “공모전·발표회 / 제출 마감 7/20”)
참가 안내(발표자 / 일반참관 구분) — 빠른 링크(발표자 등록 / 관람 등록)
시연·제출 가이드(포맷, 제출방법, 파일명 규칙)
심사 기준(요약 표)
일정(타임라인, 리허설/장비 체크)
심사위원 / 스폰서(있으면)
FAQ
Footer (주최자/문의/개인정보 처리방침/저작권 동의 링크)
추가 페이지/API:
/submit (파일 업로드/제출 확인 페이지 — 서버리스 함수)
/thank-you (등록 완료)
/admin (내부: 제출 목록 보기 — 별도 인증)
핵심 카피(그대로 사용 가능한 텍스트)
타이틀(큰): POHANG 24/7
서브: 체류형 관광 콘텐츠 공모전 & 발표회
날짜/장소: 2026년 11월 3일 (화) 18:00 — 파랑뜰 2층 드림홀
CTA(버튼): 지금 등록하기
등록 문구(간단): 발표자/일반참관 등록 → QR 스캔 또는 등록폼
제출 안내(요약): 제출 마감 2026-07-20 · 파일: PPT/PDF / 영상 링크(YouTube 비공개/Drive)
저작권 문구(요약): 제출물은 주최측 홍보·아카이빙·재가공에 사용될 수 있습니다(동의 필요).
폼(등록 / 제출) — 필드 & 유효성
등록(발표자) 필수 필드:
team_name, 대표자명, 연락처(phone), 이메일, 소속, 참가유형(presenter/viewer), 발표제목, 발표요약(200자), 발표파일(URL 또는 업로드), 동의(copyright/portrait) [boolean]
등록(관람) 필수: name, phone, email, affiliation, 동의
파일 업로드: max 500MB (권장: Drive/YouTube 링크로 제출) — 서버엔 링크만 저장
유효성:
email regex, phone (숫자), 발표요약 ≤ 200 chars
동의 체크 필수(저작권/초상권)
성공 플로우:
제출 → 저장 → 확인 이메일(회신) → /thank-you 랜딩
기술 요구사항(프론트/백)
프론트:
Static SPA 권장(React + Vite) 혹은 SSG(Next.js/Remix)
반응형: breakpoints 320/768/1024/1440
A11y: aria-label, color contrast ≥ 4.5
이미지: lazy-load, srcset(1x/2x)
백엔드(서버리스 권장):
Submission API: POST /api/submit
Payload: JSON {team_name,..., files: [{name, url, type}]} ; returns 200 + submission_id
Admin API: GET /api/submissions (auth)
Storage: 제출파일은 Drive/YouTube 권장. 시스템엔 링크 저장. (대용량 업로드 필요 시 S3/GCS)
이메일: SMTP / SendGrid to send confirm
보안:
CORS 제한, rate-limit 100/hr per IP for /api/submit
개인정보 보관기간 정책: 보관 6개월(설정)
로그/모니터링: Sentry + simple serverless logs
엔드포인트·환경변수(예시)
POST /api/submit
ENV: MAIL_API_KEY, STORAGE_BUCKET, ADMIN_AUTH_TOKEN, SITE_URL
GET /api/admin/submissions?token=<ADMIN_AUTH_TOKEN>
데이터 스펙 (데이터베이스 / 저장)
submission { id (uuid), team_name, leader_name, phone, email, affiliation, type (presenter/viewer), title, summary, files [{url, filename, type}], consent_signed (boolean), created_at (iso), status (submitted/reviewed) }
저장소: small DB (DynamoDB / Firestore / Postgres), attachments as links
UI 컴포넌트 목록 (개발 단위)
Header (Logo, nav, CTA)
Hero (title, subtitle, date, place, CTA, QR)
Section (Title + RichText + Grid)
Submission Form (form components, validations)
FAQ Accordion
Footer (contact, policy)
Admin table (list, search, download links; auth)
이미지/에셋 리스트 (파일명 제안 & 경로)
logo_primary.png (inputs/logo.png)
hero_seaside.jpg (inputs/hero_seaside.jpg) — 배경 이미지 300dpi
poster_A3_layout.svg (marketing/poster_A3_layout.svg)
insta_1080_layout.svg, story_1080x1920_layout.svg
icons/ microphone.svg, camera.svg, clock.svg, qr.svg
위치: repo/static/assets/marketing/...
SEO & 메타 (권장)
title: POHANG 24/7 — 체류형 관광 콘텐츠 공모전 & 발표회 | 포항
meta description: 포항 지역 대학생·크리에이터 대상 'POHANG 24/7' 콘텐츠 공모전 및 발표회. 제출 마감 2026-07-20. 지금 등록하세요.
Open Graph:
og:title same
og:description same
og:image: Og Poster.Png (1200×630)
twitter:card summary_large_image
canonical: {site}
Analytics / 이벤트(권장)
구글 애널리틱스 / gtag: events
event: register_start (when form open)
event: submit_success (submission complete)
event: qr_scan (if QR redirect tracked)
event: hero_cta_click
conversion: track submit_success as conversion
개인정보·법률(반드시)
동의 체크박스 텍스트(간단): “본인은 주최측이 사진·영상·저작물을 행사 홍보 목적으로 사용하는 것에 동의합니다.”
미성년자 규정: 미성년자 제출 시 법정대리인 서명 요구
개인정보 보관기간: 6개월(명시)
저작권: 수상작은 재가공하여 관광콘텐츠로 활용 가능(표기 필요)
디자인·QA 체크리스트 (검수 기준)
모든 텍스트 한국어 맞춤법·표준 표기 확인
CTA 버튼은 48px 이상, tap target 확보
QR 스캔 테스트(인쇄/모바일) — 링크 유효성
폼 유효성(필수, 이메일/전화)
접근성: 키보드 네비, 화면리더 라벨 확인
반응형: 320 / 768 / 1024 px에서 레이아웃 확인
산출물(개발자에게 넘길 파일 목록)
brief.md (이 문서)
assets/ (로고, hero, icons, svg layouts)
copy.txt (페이지별 텍스트)
api-spec.md (POST /api/submit 등)
deploy.md (Hosting/CI: 예 — Vercel/Netlify, env var 목록)
acceptance_criteria.md
배포 제안
정적 SPA + 서버리스 폼: Vercel (Next.js) 혹은 Netlify + Netlify Functions
파일 저장(첨부 링크): Google Drive(권장) 또는 S3(대용량)
도메인: pohang247.example (예시) — SSL 자동
일정(권장 최소 마일스톤)
D0 (요청일) → 디자인 시안 2안(3영업일)
D+4 → 퍼블릭 베타(폼 연동 포함)
D+7 → QA/접수 테스트, QR 검증
D+9 → 정식 배포(팀 승인 후)
책임자·연락처(팀 전달용)
제품/PM: 황고은 (PM) — contact: (전화/이메일) ← 실제 연락처 기입 필요
기술 리드: (이름) — repo 링크/권한 필요
디자이너: 서유림 (디자인 소스/Canva 사용 담당)
추가 메모(참조 사이트 연동)
참조 사이트의 “Prompt(서비스형 레이아웃)” 스타일을 따라 Hero → 기능 소개 → 사례 → CTA 순으로 배치. 복합 카드(예시/케이스)를 넣어 방문자 신뢰도 확보.