# SPEC-002: POHANG 24/7 랜딩 페이지 — 마케팅 마이크로사이트 전환

Created: 2026-08-11
Status: Planned
Priority: High
Assigned: (manual - manager-ddd 역할 대행)
Related SPECs: SPEC-001-landing-registration (Superseded by this SPEC), Pohang_24_7 SPEC-AUTH-001, Pohang_24_7 SPEC-SUBMIT-001
Epic: EPIC-POHANG247
Estimated Effort: 1인 1일
Labels: frontend, landing-page, next.js, integration
Version: 1.1.0

> **Amendment (2026-08-11)**: 공모전 포스터 초안(제출 담당자 작성)이 전달되어, 아래 Unwanted
> 요구사항 중 고정 마감일·구체 파일 형식 관련 항목을 완화했다. 자세한 내용은
> "Content Source of Truth" 절 참고.

## Description

`Pohang_24_landing`을 자체 등록/제출/관리자 기능이 없는 순수 정보·마케팅 마이크로사이트로
전환한다. 실제 회원가입·작품 제출·투표·심사·관리자 기능은 별도 저장소인
[Pohang_24_7](https://github.com/manitri1/pohang_24_7)이 전담하며, 이 사이트는 Hero·행사
정보·참가 방법·제출 가이드·심사 기준·일정·FAQ 등 정보 섹션만 제공하고 모든 실행 동작(CTA,
QR)은 Pohang_24_7의 실제 라우트로 아웃바운드 링크한다.

### 배경

동일한 오프라인 행사(2026-11-03 파랑뜰 2층 드림홀)를 위해 `Pohang_24_landing`(자체 등록폼 +
로컬 JSON 저장소 + 자체 `/admin`)과 `Pohang_24_7`(Supabase 기반 회원가입/로그인/제출/투표/
심사/관리자, 7개 SPEC 구현)이라는 두 개의 별도 코드베이스가 동시에 존재하는 것이 확인되었다.
두 시스템이 등록/제출 데이터를 각자 다른 곳에 저장하면 운영 시 데이터가 분산되고 혼란이
생기므로, 랜딩 사이트의 자체 백엔드 기능을 제거하고 Pohang_24_7을 단일 소스 오브 트루스로
삼는다.

### User Stories

- 방문자로서, 랜딩 페이지에서 행사 정보(일정·심사기준·FAQ)를 확인하고 싶다
- 참가 희망자로서, 랜딩 페이지의 CTA를 눌러 곧바로 포항 24.7 플랫폼 회원가입/제출 페이지로
  이동하고 싶다
- 현장 참관 희망자로서, 별도 등록 없이 발표회에 참석할 수 있다는 사실을 랜딩 페이지에서
  확인하고 싶다

## Requirements (EARS)

### Ubiquitous

- 시스템은 항상 등록/제출/관리자 관련 데이터를 자체적으로 수집·저장하지 않아야 한다
- 시스템은 항상 참가 관련 CTA와 Hero QR 코드의 대상 URL을 `NEXT_PUBLIC_PLATFORM_URL` 환경
  변수 기반의 `lib/links.ts`(`buildPlatformUrl`)를 통해 생성해야 한다
- 시스템은 항상 심사 기준 섹션에 Pohang_24_7의 `.moai/project/product.md`와 동일한 4개 항목과
  가중치(실행가능성 30% / 창의성 30% / 지역연계성 20% / 완성도 20%)를 표시해야 한다

### Event-Driven

- WHEN 사용자가 Hero 또는 헤더의 CTA를 클릭하면 THEN `${NEXT_PUBLIC_PLATFORM_URL}/signup`으로
  이동한다
- WHEN 사용자가 "참가 방법" 섹션의 "이미 계정이 있다면" 링크를 클릭하면 THEN
  `${NEXT_PUBLIC_PLATFORM_URL}/submit`으로 이동한다
- WHEN 사용자가 "온라인 갤러리에서 감상하기" 링크를 클릭하면 THEN
  `${NEXT_PUBLIC_PLATFORM_URL}/gallery`로 이동한다
- WHEN 사용자가 Hero의 QR 코드를 스캔하면 THEN 주 CTA와 동일한 URL(`/signup`)로 이동한다

### State-Driven

- IF `NEXT_PUBLIC_PLATFORM_URL` 환경 변수가 설정되지 않으면 THEN `lib/links.ts`는
  플레이스홀더 도메인(`https://pohang247.example`)으로 폴백해야 한다

### Unwanted

- 시스템은 `/admin`, `/thank-you`, `/api/submit`, `/api/admin/submissions` 라우트를
  제공하지 않아야 한다(더 이상 존재하지 않으므로 404를 반환해야 한다)
- 시스템은 "일반참관"을 위한 별도 등록 폼이나 백엔드를 제공하지 않아야 한다 — 현장 참관은
  등록 없이 안내 문구로만 제공되어야 한다(회귀 방지: 향후 다시 별도 viewer 등록 백엔드를
  추가하지 않는다)
- 시스템은 공모전 포스터 초안(2026-08-11)이나 Pohang_24_7 정책 문서 등 확인 가능한 출처가
  없는 사실(예: 이전 SPEC-001의 근거 없는 "2026-07-20", "2026-11-20" 마감일, 미성년자
  법정대리인 규정)을 단정적으로 표시하지 않아야 한다. (2026-08-11 개정: 포스터 초안에
  명시된 제출 마감(2026-10-02 17:00)과 제출 형식(숏폼 영상 60초 이내, 이미지, 1인당 1작품,
  파일명 규칙)은 확인 가능한 출처가 있으므로 예외적으로 반영한다 — 단, Pohang_24_7의 실제
  구현과 조율되지 않았을 수 있음을 "Content Source of Truth"에 명시한다)

### Optional

- 가능하면 Hero/Header CTA에 analytics(gtag) `hero_cta_click` 이벤트를 연결한다

## Content Source of Truth

랜딩 페이지의 행사 사실 정보는 두 출처를 기준으로 한다:

1. **Pohang_24_7 프로젝트 문서** (`E:\work\Projects\Pohang_24_7\.moai\project\product.md`,
   `docs/ops-policy.md`) — 일정(오프라인 발표회), 장소, 심사 기준 가중치, 점수 산정 방식
2. **공모전 포스터 초안** (2026-08-11, 제출 담당자 작성) — 제출 마감(2026-10-02 17:00),
   제출서류(개인정보 수집·이용 동의서, 콘텐츠 원본파일), 제출형식(숏폼 영상 60초 이내
   MP4·H.264 권장 또는 이미지 JPG/PNG, 1인(팀)당 1작품), 파일명 규칙
   (`teamname_title_YYYYMMDD.ext`), 참여대상(누구나), 유의사항(저작권·초상권, 재단 공익사업
   활용, 미반환)

두 출처가 갱신되면 이 랜딩 사이트의 관련 카피도 함께 갱신해야 한다.

**미해결 사항 (조율 필요)**: 포스터 초안은 제출 방법을 "논의 필요"로 표시했다(등록폼+이메일
제출 vs. 등록 사이트 제출, 미정). 현재는 Pohang_24_7 플랫폼 CTA(`/signup`, `/submit`)를 주
경로로 유지하고 이메일 제출을 대안으로 병기하되, 이메일 주소는 아직 확정되지 않아 "추후
공지" 플레이스홀더로 표시한다. 또한 포스터의 제출형식(숏폼 영상 60초 제한, 이미지 전용
옵션, 파일명 규칙)은 Pohang_24_7의 실제 `/submit` 구현(영상 링크 또는 파일, 길이 제한·이미지
전용 옵션·파일명 검증 미확인)과 아직 조율되지 않았을 수 있다. 두 프로젝트 담당자 간 확인이
필요하다.

## Constraints

### Technical Constraints
- Next.js 16 + TypeScript, Tailwind CSS (변경 없음)
- 환경변수: `SITE_URL`(이 사이트 자체 메타용), `NEXT_PUBLIC_PLATFORM_URL`(Pohang_24_7 URL)
- `ADMIN_AUTH_TOKEN`은 더 이상 필요하지 않다 (제거)

### Business Constraints
- Pohang_24_7이 아직 배포되지 않은 상태이므로, `NEXT_PUBLIC_PLATFORM_URL`은 배포 전까지
  플레이스홀더 값을 사용하며 실제 도메인 확정 시 갱신이 필요하다

## Success Criteria

- 랜딩 페이지가 자체 등록/제출/저장/관리자 기능 없이 정보 섹션 + 아웃바운드 CTA만으로
  구성된다
- 모든 CTA/QR이 `NEXT_PUBLIC_PLATFORM_URL` 기반으로 일관되게 생성된다
- 심사기준/일정/FAQ 카피가 Pohang_24_7의 authoritative 문서와 일치한다
- 삭제된 라우트가 모두 404를 반환한다
- `npm test`/`npm run build`/`npm run lint`가 모두 통과한다

## Test Scenarios

| ID | Category | Scenario | Input | Expected | Status |
|---|---|---|---|---|---|
| TC-1 | Normal | `buildPlatformUrl` 경로 결합 | `NEXT_PUBLIC_PLATFORM_URL=https://example.com`, path=`/signup` | `https://example.com/signup` | Pending |
| TC-2 | Normal | 슬래시 없는 경로 정규화 | path=`submit` | `https://example.com/submit` | Pending |
| TC-3 | Normal | base URL trailing slash 제거 | base=`https://example.com/` | trailing slash 없이 결합 | Pending |
| TC-4 | UI | Hero CTA href | 렌더링 | `${NEXT_PUBLIC_PLATFORM_URL}/signup` | Pending |
| TC-5 | UI | Header CTA href | 렌더링 | `${NEXT_PUBLIC_PLATFORM_URL}/signup` | Pending |
| TC-6 | UI | QR 코드 대상 | 렌더링 | CTA와 동일한 URL 인코딩 | Pending |
| TC-7 | Route | 삭제된 라우트 확인 | `GET /admin`, `/thank-you`, `POST /api/submit`, `GET /api/admin/submissions` | 모두 404 | Pending |
| TC-8 | Content | 심사기준 가중치 일치 | `/` 렌더링 | Pohang_24_7 product.md와 동일 | Pending |

## References

- 원본 기획(1차): [refs/pohang_24_7_idea.md](../../../refs/pohang_24_7_idea.md)
- 이전 SPEC(Superseded): [SPEC-001-landing-registration](../SPEC-001-landing-registration/spec.md)
- Pohang_24_7 프로젝트 문서: `E:\work\Projects\Pohang_24_7\.moai\project\product.md`,
  `E:\work\Projects\Pohang_24_7\docs\ops-policy.md`
