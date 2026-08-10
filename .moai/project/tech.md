# Tech: POHANG 24/7 랜딩 페이지

## 스택 선택

| 영역 | 선택 | 근거 |
|---|---|---|
| 프레임워크 | Next.js 15 (App Router) + TypeScript | refs 문서의 배포 제안("정적 SPA + 서버리스 폼: Vercel(Next.js)")과 일치. 페이지(SSG/SSR)와 API Route(/api/submit)를 한 프로젝트에서 처리 가능 |
| 스타일링 | Tailwind CSS | 빠른 반응형 구현(320/768/1024/1440 breakpoint), SKT 참조 페이지 스타일의 카드/그리드 레이아웃에 적합 |
| 폼 검증 | Zod + React Hook Form | 클라이언트/서버 공통 스키마 재사용, 이메일/전화/글자수 유효성 규칙을 선언적으로 관리 |
| 저장소(MVP) | 로컬 JSON 파일 저장소 (`data/submissions.json`) | 클라우드 DB 자격 증명 없음. `lib/store.ts` 인터페이스로 감싸 추후 Firestore/Postgres로 교체 용이하게 구성 |
| 테스트 | Vitest + Testing Library | 폼 유효성 검증 로직, API 라우트 단위 테스트 |
| 배포 | Vercel | Next.js 네이티브 지원, 서버리스 API Route 자동 배포 |

## 개발 환경 요구사항

- Node.js 20 LTS 이상, npm
- 환경 변수: `ADMIN_AUTH_TOKEN` (관리자 페이지 인증), `SITE_URL`
  - (후속) `MAIL_API_KEY`, `STORAGE_BUCKET` — 실 이메일 발송/클라우드 저장 연동 시 추가

## 아키텍처 개요

- `app/` — App Router 페이지: `/`(랜딩), `/thank-you`, `/admin`
- `app/api/submit/route.ts` — 등록/제출 API (POST)
- `app/api/admin/submissions/route.ts` — 제출 목록 조회 API (GET, 토큰 인증)
- `lib/` — 폼 스키마(zod), 저장소 어댑터, 타입 정의
- `components/` — Header, Hero, Section, SubmissionForm, FaqAccordion, Footer, AdminTable
- `data/submissions.json` — MVP 로컬 저장소 (git-ignore 대상, 배포 환경에서는 실 DB로 교체 필요)

## 향후 교체 지점

- 저장소: `lib/store.ts`의 `SubmissionStore` 인터페이스만 구현체를 교체하면 Firestore/Postgres/DynamoDB로 전환 가능
- 이메일: 제출 성공 후 확인 메일 발송 자리(TODO 주석)에 SendGrid/SMTP 연동 추가
