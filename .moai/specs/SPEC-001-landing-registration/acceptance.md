# Acceptance Criteria: SPEC-001

> **Superseded by SPEC-002** (2026-08-11) — [SPEC-002-marketing-site-pivot/acceptance.md](../SPEC-002-marketing-site-pivot/acceptance.md) 참고. 이력 보존 목적으로만 남겨둔다.

## 기능 승인 기준

- [x] 랜딩 페이지(`/`)에 Hero, 한줄요약, 참가안내, 제출가이드, 심사기준, 일정, FAQ, 등록폼, Footer 섹션이 모두 표시된다
- [x] Hero의 "지금 등록하기" CTA 클릭 시 등록 폼 섹션으로 이동한다 (href="#register" 렌더링 확인)
- [x] 참가유형(발표자/관람) 선택에 따라 폼 필드가 동적으로 전환된다 (코드 리뷰로 확인, 브라우저 클릭 수동 QA는 미실시)
- [x] 발표자 등록: team_name/대표자명/연락처/이메일/소속/발표제목/발표요약(<=200자)/발표파일 URL/동의 필수
- [x] 관람 등록: name/phone/email/affiliation/동의 필수
- [x] 클라이언트 유효성 검증(zod)과 서버 유효성 검증이 동일 규칙을 공유한다 (lib/schema.ts를 클라이언트·서버 공통 사용)
- [x] 제출 성공 시 `/thank-you`로 이동하고, 실패 시 필드별 에러 메시지가 표시된다
- [x] `/admin`은 올바른 `ADMIN_AUTH_TOKEN` 없이는 제출 목록을 노출하지 않는다 (curl로 401/200 확인)

## 디자인/QA 체크리스트 (refs 문서 기준)

- [ ] 모든 텍스트 한국어 맞춤법 확인 (사람에 의한 최종 교정 필요)
- [x] CTA 버튼 48px 이상, tap target 확보 (h-12 = 48px 적용)
- [ ] 반응형: 320 / 768 / 1024 / 1440px 레이아웃 확인 (실제 브라우저 시각 검수 필요 — 이 세션에서는 미실시)
- [x] 접근성: 폼 필드에 aria-label 적용, 시맨틱 HTML(label/legend/fieldset) 사용
- [ ] 접근성: 키보드 내비게이션 수동 테스트, 색상 대비 4.5:1 실측 (브라우저 수동 QA 필요)
- [x] 저작권/초상권 동의 문구 및 체크박스 노출
- [x] SEO 메타(title, description, OG, canonical) 적용 확인 (app/layout.tsx)

## 테스트 실행 기준

- [x] `npm test` — 스키마/스토어/API 라우트 단위 테스트 전부 통과 (16/16 pass)
- [x] `npm run build` — 타입 에러 없이 빌드 성공
- [x] `npm run lint` — lint 에러 없음 (경고 1건: react-hook-form watch 관련, 실오류 아님)

## 완료 정의 (Definition of Done)

SPEC-001의 모든 기능 승인 기준과 테스트 실행 기준이 통과하고, `.moai/specs/SPEC-001-landing-registration/spec.md`의 Test Scenarios 표가 전부 Pass로 갱신되면 완료로 간주한다.
