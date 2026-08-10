# Acceptance Criteria: SPEC-002

## 기능 승인 기준

- [x] 랜딩 페이지(`/`)가 자체 등록/제출 폼 없이 Hero, 한줄요약, 참가방법, 제출가이드,
      심사기준, 일정, FAQ, Footer로만 구성된다
- [x] Hero CTA와 QR 코드가 동일하게 `${NEXT_PUBLIC_PLATFORM_URL}/signup`을 가리킨다
- [x] Header CTA가 `${NEXT_PUBLIC_PLATFORM_URL}/signup`을 가리킨다
- [x] 참가방법 섹션의 보조 링크가 `${NEXT_PUBLIC_PLATFORM_URL}/submit`, 갤러리 링크가
      `${NEXT_PUBLIC_PLATFORM_URL}/gallery`를 가리킨다
- [x] `/admin`, `/thank-you`, `POST /api/submit`, `GET /api/admin/submissions` 라우트가
      모두 제거되어 404를 반환한다
- [x] 심사기준 섹션이 실행가능성 30% / 창의성 30% / 지역연계성 20% / 완성도 20%를 표시한다
- [x] FAQ에 발표자/일반참관 자체 등록이나 삭제된 로컬 폼에 대한 언급이 없다
- [x] Footer가 개인정보 처리를 Pohang_24_7 플랫폼 정책으로 위임하는 문구로 되어 있다
- [x] `.moai/specs/SPEC-001-landing-registration/`의 3개 문서 모두 Superseded 표시가 있다

## 테스트 실행 기준

- [x] `npm test` — `lib/links.test.ts` 전부 통과
- [x] `npm run build` — 타입 에러 없이 빌드 성공
- [x] `npm run lint` — lint 에러 없음

## 완료 정의 (Definition of Done)

SPEC-002의 모든 기능 승인 기준과 테스트 실행 기준이 통과하고, `spec.md`의 Test Scenarios 표가
전부 Pass로 갱신되면 완료로 간주한다.
