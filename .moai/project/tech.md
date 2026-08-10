# Tech: POHANG 24/7 랜딩 페이지

## 스택 선택

| 영역 | 선택 | 근거 |
|---|---|---|
| 프레임워크 | Next.js 16 (App Router) + TypeScript | 정적 정보 페이지 하나(`/`)만 서빙. Pohang_24_7과의 CTA/QR 연동은 순수 클라이언트 링크로 처리되므로 서버 로직이 필요 없다 |
| 스타일링 | Tailwind CSS | 빠른 반응형 구현(320/768/1024/1440 breakpoint), SKT 참조 페이지 스타일의 카드/그리드 레이아웃에 적합 |
| QR 생성 | `qrcode` | Hero의 QR 코드를 서버 컴포넌트에서 빌드타임/요청타임에 생성, 별도 이미지 자산 불필요 |
| 테스트 | Vitest | `lib/links.ts`의 URL 빌드 로직 단위 테스트 |
| 배포 | Vercel | Next.js 네이티브 지원 |

## 개발 환경 요구사항

- Node.js 20 LTS 이상, npm
- 환경 변수: `SITE_URL`(이 사이트 자체 OG/canonical용), `NEXT_PUBLIC_PLATFORM_URL`(Pohang_24_7
  배포 URL — CTA/QR 대상 생성에 사용, 미배포 상태이므로 현재는 플레이스홀더)

## 아키텍처 개요

- `app/page.tsx` — 유일한 페이지. 정보 섹션(Hero/참가방법/제출가이드/심사기준/일정/FAQ)만
  구성하며 별도 API Route가 없다
- `lib/links.ts` — `buildPlatformUrl(path)`: `NEXT_PUBLIC_PLATFORM_URL` + path를 결합해
  Pohang_24_7의 실제 라우트로 향하는 절대 URL을 생성
- `components/` — Header, Hero, Section, FaqAccordion, Footer
- 로컬 데이터 저장소, 자체 API Route, 관리자 인증 없음 (Pohang_24_7이 전담)

## Pohang_24_7과의 관계

이 프로젝트는 Pohang_24_7의 코드를 참조/의존하지 않는다(별도 배포, 별도 저장소). 유일한
연결점은 `NEXT_PUBLIC_PLATFORM_URL` 환경 변수를 통한 런타임 아웃바운드 링크뿐이다. 행사
사실 정보(일정, 심사 기준 가중치)는 Pohang_24_7의 `.moai/project/product.md`,
`docs/ops-policy.md`를 authoritative source로 삼아 수동으로 동기화한다.

## 이전 아키텍처 (Superseded)

이전에는 자체 등록 폼(zod + React Hook Form) + 로컬 JSON 저장소(`lib/store.ts`) +
`/api/submit`, `/api/admin/submissions` API Route + `/admin`, `/thank-you` 페이지를 갖춘
독립형 구조였다. Pohang_24_7과의 기능 중복으로 SPEC-002에서 전부 제거되었다. 자세한 내용은
[SPEC-001](../specs/SPEC-001-landing-registration/spec.md)(Superseded) 참고.
