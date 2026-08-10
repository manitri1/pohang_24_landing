# SPEC-001: POHANG 24/7 랜딩 페이지 및 등록/제출 접수

Created: 2026-08-10
Status: Superseded by SPEC-002 (2026-08-11)
Priority: High
Assigned: (manual - manager-ddd 역할 대행)
Related SPECs: -
Epic: EPIC-POHANG247
Estimated Effort: 1인 3~4일
Labels: frontend, backend, landing-page, next.js
Version: 1.0.0

> **Superseded 안내**: 이 SPEC이 정의한 자체 등록폼/로컬 저장소/`/admin` 구조는
> 실제 콘테스트 플랫폼인 [Pohang_24_7](https://github.com/manitri1/pohang_24_7)와 기능이
> 중복되어 제거되었다. 현재 랜딩 페이지의 유효 범위는
> [SPEC-002-marketing-site-pivot](../SPEC-002-marketing-site-pivot/spec.md)를 참고할 것.
> 본 문서는 이력 보존 목적으로만 남겨둔다.

## Description

포항 "POHANG 24/7" 체류형 관광 콘텐츠 공모전·발표회를 홍보하고, 발표자/일반참관 등록 및 발표 제출물을 접수하는 단일 랜딩 페이지(Next.js)를 구현한다. 참조 톤: SKT 모두의 promp.T 공모전 페이지(Hero → 기능/혜택 카드 → 사례 → FAQ → 푸터).

### User Stories

- 발표자로서, 팀 정보와 발표 자료 링크를 제출하여 공모전에 참가 신청하고 싶다
- 일반 관람객으로서, 이름과 연락처만으로 간단히 현장참가를 등록하고 싶다
- 방문자로서, 행사 일정·제출 가이드·심사 기준·FAQ를 한 페이지에서 확인하고 싶다
- 운영진으로서, 제출된 등록 목록을 관리자 페이지에서 확인하고 싶다

## Requirements (EARS)

### Ubiquitous

- 시스템은 항상 반응형 레이아웃(320/768/1024/1440px breakpoint)을 제공해야 한다
- 시스템은 항상 CTA 버튼의 tap target을 48px 이상으로 유지해야 한다
- 시스템은 항상 폼 제출 시 서버 측에서 클라이언트와 동일한 유효성 규칙을 재검증해야 한다
- 시스템은 항상 등록/제출 데이터를 `submission_id`(uuid)와 함께 저장해야 한다
- 시스템은 항상 접근성 기준(색상 대비 4.5:1 이상, 폼 필드 aria-label)을 준수해야 한다

### Event-Driven

- WHEN 사용자가 Hero의 "지금 등록하기" CTA를 클릭하면 THEN 등록 폼 섹션으로 스크롤 이동한다
- WHEN 사용자가 참가유형(발표자/관람)을 선택하면 THEN 해당 유형에 맞는 폼 필드 세트를 표시한다
- WHEN 사용자가 필수 필드를 모두 채우고 제출 버튼을 클릭하면 THEN `POST /api/submit`을 호출한다
- WHEN `/api/submit`이 200을 반환하면 THEN 클라이언트는 `/thank-you` 페이지로 이동한다
- WHEN `/api/submit`이 유효성 오류(400)를 반환하면 THEN 문제가 된 필드 아래에 에러 메시지를 표시한다
- WHEN 관리자가 `/admin`에서 올바른 토큰을 입력하면 THEN 제출 목록 테이블을 표시한다

### State-Driven

- IF 참가유형이 "presenter"이면 THEN team_name, 발표제목, 발표요약, 발표파일 URL 필드를 필수로 요구한다
- IF 참가유형이 "viewer"이면 THEN name, phone, email, affiliation 필드만 필수로 요구한다
- IF 저작권/초상권 동의 체크박스가 체크되지 않았으면 THEN 제출 버튼을 비활성화하거나 제출 시 에러를 반환한다
- IF `GET /api/admin/submissions` 요청의 token 쿼리 파라미터가 `ADMIN_AUTH_TOKEN`과 일치하지 않으면 THEN 401을 반환한다

### Unwanted

- 시스템은 이메일 형식이 올바르지 않은 등록을 저장하지 않아야 한다
- 시스템은 발표요약이 200자를 초과하는 제출을 허용하지 않아야 한다
- 시스템은 동의 체크박스 미체크 상태의 제출을 저장하지 않아야 한다
- 시스템은 관리자 토큰 없이 제출 목록 데이터를 노출하지 않아야 한다

### Optional

- 가능하면 Hero에 QR 코드 이미지를 표시하여 모바일 등록을 돕는다
- 가능하면 등록 시작/제출 성공 이벤트를 analytics(gtag)로 전송한다 (`register_start`, `submit_success`, `hero_cta_click`)

## API Specification

### POST /api/submit

Request (발표자 예시):
```json
{
  "type": "presenter",
  "teamName": "몽쉘야호",
  "leaderName": "황고은",
  "phone": "01012345678",
  "email": "team@example.com",
  "affiliation": "포항공대",
  "title": "포항 24시 로컬 콘텐츠",
  "summary": "200자 이내 발표 요약...",
  "fileUrl": "https://drive.google.com/...",
  "consent": true
}
```

Success Response (200 OK):
```json
{
  "submissionId": "b3f1...-uuid",
  "status": "submitted"
}
```

Error Response (400 Bad Request):
```json
{
  "error": "VALIDATION_ERROR",
  "message": "요청 값이 유효하지 않습니다",
  "details": [
    { "field": "email", "issue": "이메일 형식이 올바르지 않습니다" }
  ]
}
```

### GET /api/admin/submissions?token=ADMIN_AUTH_TOKEN

Success Response (200 OK): `submission[]` (제출 스키마 배열)
Error Response (401 Unauthorized): `{ "error": "UNAUTHORIZED" }`

## Data Spec

```
Submission {
  id: string (uuid)
  type: "presenter" | "viewer"
  teamName?: string
  leaderName: string          // presenter: 대표자명 / viewer: name
  phone: string
  email: string
  affiliation: string
  title?: string               // presenter only
  summary?: string              // presenter only, <=200 chars
  fileUrl?: string               // presenter only
  consent: boolean
  createdAt: string (ISO)
  status: "submitted" | "reviewed"
}
```

## Constraints

### Technical Constraints
- Next.js 15 (App Router) + TypeScript, Tailwind CSS
- 저장소(MVP): `data/submissions.json` 로컬 파일, `lib/store.ts` 인터페이스로 추상화
- 환경변수: `ADMIN_AUTH_TOKEN`, `SITE_URL`

### Business Constraints
- 계획서 제출 마감: 2026-07-20 / 프로젝트 최종 마감: 2026-11-20 (페이지 카피에 명시)
- 개인정보 보관기간 6개월 (정책 문구 표기, 실제 자동 삭제 배치는 범위 밖)

## Success Criteria

- Hero/참가안내/제출가이드/심사기준/일정/FAQ 섹션이 모두 랜딩 페이지에 렌더링된다
- 발표자/관람 등록 폼이 각 유형별 필수 필드와 유효성 규칙을 정확히 적용한다
- `/api/submit`이 유효한 요청에 대해 200과 submissionId를 반환하고 로컬 저장소에 기록한다
- 유효하지 않은 요청은 400과 필드별 에러 상세를 반환한다
- `/admin`은 올바른 토큰 없이는 목록을 노출하지 않는다
- Lighthouse 접근성 점수 및 반응형 레이아웃이 320/768/1024/1440px에서 깨지지 않는다

## Test Scenarios

| ID | Category | Scenario | Input | Expected | Status |
|---|---|---|---|---|---|
| TC-1 | Normal | 발표자 등록 성공 | 유효한 presenter payload | 200, submissionId 반환 | Pass (schema/route test) |
| TC-2 | Normal | 관람 등록 성공 | 유효한 viewer payload | 200, submissionId 반환 | Pass (schema/route test + 수동 curl) |
| TC-3 | Error | 이메일 형식 오류 | email: "notanemail" | 400, VALIDATION_ERROR | Pass (schema/route test) |
| TC-4 | Error | 발표요약 200자 초과 | summary 201자 | 400, VALIDATION_ERROR | Pass (schema test) |
| TC-5 | Error | 동의 미체크 | consent: false | 400, VALIDATION_ERROR | Pass (schema/route test) |
| TC-6 | Error | 필수 필드 누락(presenter) | title 누락 | 400, VALIDATION_ERROR | Pass (schema test) |
| TC-7 | Admin | 올바른 토큰 | 정확한 token | 200, 목록 반환 | Pass (route test + 수동 curl) |
| TC-8 | Admin | 잘못된 토큰 | 틀린 token | 401, UNAUTHORIZED | Pass (route test + 수동 curl) |
| TC-9 | UI | Hero CTA 클릭 | 클릭 | 등록 섹션으로 스크롤 | Pass (href="#register" 렌더링 확인) |
| TC-10 | UI | 참가유형 전환 | presenter -> viewer | 필드셋 변경 | Pass (렌더링/코드 리뷰로 확인, 브라우저 수동 클릭 미실시) |

## References

- 원본 기획: [refs/pohang_24_7_idea.md](../../../refs/pohang_24_7_idea.md)
- 프로젝트 개요: [.moai/project/product.md](../../project/product.md)
