# Plan: SPEC-002 마케팅 마이크로사이트 전환

## Task Breakdown

1. **공유 링크 헬퍼**
   - `lib/links.ts`: `buildPlatformUrl(path)` — `NEXT_PUBLIC_PLATFORM_URL` + path 결합
   - `lib/links.test.ts`: 경로 정규화·trailing slash 테스트 먼저 작성

2. **환경/문서 갱신**
   - `.env.example`: `ADMIN_AUTH_TOKEN` 제거, `NEXT_PUBLIC_PLATFORM_URL` 추가
   - `deploy.md`, `README.md`: 환경 변수·배포 순서·아웃바운드 링크 구조 반영

3. **컴포넌트 수정**
   - `components/Hero.tsx`: QR/CTA 대상을 `buildPlatformUrl("/signup")`으로, 고정 마감 배지 제거
   - `components/Header.tsx`: CTA를 `buildPlatformUrl("/signup")`으로, nav 라벨 "참가 방법"으로 변경
   - `components/Footer.tsx`: 개인정보 문구를 Pohang_24_7 정책 위임으로 변경
   - `components/FaqAccordion.tsx`: 5개 항목 전면 재작성

4. **페이지 조립**
   - `app/page.tsx`: `#guide`를 참가방법(CTA 카드 + 현장참관 안내 + 갤러리 링크)으로 재구성,
     `#submission` 카피 재작성, `#criteria` 가중치 반영, `#schedule` 재작성, `#register`
     섹션(SubmissionForm) 제거
   - `app/layout.tsx`: meta description에서 고정 마감일 제거

5. **중복 기능 삭제**
   - `components/SubmissionForm.tsx`, `components/AdminTable.tsx`
   - `app/admin/`, `app/thank-you/`, `app/api/submit/`, `app/api/admin/`
   - `lib/schema.ts`(+test), `lib/store.ts`(+test), `lib/types.ts`, `data/`
   - 삭제 전 Grep으로 잔여 참조 확인

6. **의존성 정리**
   - `package.json`에서 `react-hook-form`, `zod`, `uuid`, `@types/uuid` 제거 후 재설치

7. **품질 검증**
   - `npm test`, `npm run build`, `npm run lint` 통과 확인
   - 수동 스모크: CTA/QR URL 일치, 삭제 라우트 404, 심사기준 카피 일치

## Dependency Order

공유 링크 헬퍼 → 환경/문서 → 컴포넌트 → 페이지 조립 → 중복 기능 삭제 → 의존성 정리 →
SPEC/프로젝트 문서 갱신 → 품질 검증

## Out of Scope

- Pohang_24_7 저장소 자체에 대한 변경 (읽기 전용 참조만)
- 두 프로젝트의 모노레포 병합
- 실제 도메인 확정 전 `NEXT_PUBLIC_PLATFORM_URL` 실값 설정 (Pohang_24_7 배포 후 별도 작업)
