# Plan: SPEC-001 POHANG 24/7 랜딩 페이지

> **Superseded by SPEC-002** (2026-08-11) — [SPEC-002-marketing-site-pivot/plan.md](../SPEC-002-marketing-site-pivot/plan.md) 참고. 이력 보존 목적으로만 남겨둔다.

## Task Breakdown

1. **프로젝트 스캐폴딩**
   - Next.js 15(App Router) + TypeScript + Tailwind CSS 초기화
   - Vitest + Testing Library 개발 의존성 설치
   - `.env.example` 작성 (`ADMIN_AUTH_TOKEN`, `SITE_URL`)

2. **공통 데이터 레이어 (Red -> Green)**
   - `lib/schema.ts`: zod 스키마 (presenter/viewer 분기, 200자 제한, 동의 필수)
   - `lib/schema.test.ts`: 유효/무효 케이스 테스트 먼저 작성
   - `lib/store.ts`: `SubmissionStore` 인터페이스 + `JsonFileSubmissionStore` 구현
   - `lib/store.test.ts`: 저장/조회 동작 테스트

3. **API 라우트 (Red -> Green)**
   - `app/api/submit/route.ts`: POST, zod 검증 -> store 저장 -> 200/400
   - `app/api/submit/route.test.ts`
   - `app/api/admin/submissions/route.ts`: GET, 토큰 검증 -> 200/401
   - `app/api/admin/submissions/route.test.ts`

4. **UI 컴포넌트**
   - `components/Header.tsx`, `Hero.tsx`, `Section.tsx`, `FaqAccordion.tsx`, `Footer.tsx`
   - `components/SubmissionForm.tsx`: react-hook-form + zodResolver, presenter/viewer 토글
   - `components/AdminTable.tsx`

5. **페이지 조립**
   - `app/page.tsx`: Hero -> 한줄요약 -> 참가안내 -> 제출가이드 -> 심사기준 -> 일정 -> FAQ -> 등록폼 -> Footer
   - `app/thank-you/page.tsx`
   - `app/admin/page.tsx`: 토큰 입력 폼 + AdminTable

6. **SEO/메타**
   - `app/layout.tsx`에 title/description/OG/Twitter 메타 설정

7. **품질 검증**
   - `npm run build`, `npm test`, `npm run lint` 실행 및 통과 확인

## Dependency Order

스캐폴딩 → 데이터 레이어(테스트 우선) → API 라우트(테스트 우선) → UI 컴포넌트 → 페이지 조립 → SEO → 품질 검증

## Out of Scope (후속 SPEC)

- 실 이메일 발송(SendGrid/SMTP) 연동
- 클라우드 DB 마이그레이션 (Firestore/Postgres)
- rate-limit, Sentry 모니터링 등 프로덕션 운영 강화
