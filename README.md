# POHANG 24/7 랜딩 페이지

체류형 관광 콘텐츠 공모전 & 발표회를 소개하는 정보/마케팅 마이크로사이트 (Next.js 16 + TypeScript
+ Tailwind CSS). 실제 회원가입·작품 제출·투표·심사·관리자 기능은 별도 저장소인
[Pohang_24_7](https://github.com/manitri1/pohang_24_7)에서 처리하며, 이 사이트는 방문자를 그
플랫폼으로 안내(아웃바운드 링크)하는 역할만 합니다.

기획 원본: [refs/pohang_24_7_idea.md](refs/pohang_24_7_idea.md)
MoAI-ADK 프로젝트 문서: [.moai/project/](.moai/project/) · SPEC: [.moai/specs/SPEC-002-marketing-site-pivot/](.moai/specs/SPEC-002-marketing-site-pivot/) (이전 자체 등록 방식 SPEC은 [SPEC-001](.moai/specs/SPEC-001-landing-registration/)에 보존, Superseded)

## 시작하기

```bash
npm install
cp .env.example .env.local   # SITE_URL, NEXT_PUBLIC_PLATFORM_URL 값 채우기
npm run dev                   # http://localhost:3000
```

## 스크립트

| 명령 | 설명 |
|---|---|
| `npm run dev` | 개발 서버 실행 |
| `npm run build` | 프로덕션 빌드 |
| `npm start` | 빌드된 앱 실행 |
| `npm test` | Vitest 단위 테스트 실행 |
| `npm run lint` | ESLint 검사 |

## 환경 변수

`.env.example` 참고. `SITE_URL`(이 사이트 자체의 배포 도메인, OG/canonical용)과
`NEXT_PUBLIC_PLATFORM_URL`(Pohang_24_7의 배포 URL, CTA/QR 대상)이 필요합니다.

## Pohang_24_7과의 관계

이 저장소는 등록/제출 데이터를 직접 저장하지 않습니다. Hero·헤더의 CTA와 QR 코드는 모두
`lib/links.ts`의 `buildPlatformUrl()`을 통해 `NEXT_PUBLIC_PLATFORM_URL` 기준으로 생성되며
Pohang_24_7의 `/signup`, `/submit`, `/gallery`로 연결됩니다. 심사 기준·일정 등 사실 정보는
Pohang_24_7의 `.moai/project/product.md`, `docs/ops-policy.md`를 기준으로 맞춰져 있으므로,
해당 문서가 바뀌면 이 사이트의 카피도 함께 갱신해야 합니다.

## 배포

[deploy.md](deploy.md) 참고 (Vercel 배포 절차, 환경 변수 목록).

## 미구현 (후속 작업)

- 실제 로고·Hero 이미지·OG 이미지 자산 교체
- Analytics(gtag) 이벤트 실제 GA4 속성 연결
- 반응형/접근성 브라우저 수동 QA
- Pohang_24_7 배포 후 `NEXT_PUBLIC_PLATFORM_URL`을 실제 도메인으로 교체
- 제출 담당 이메일 주소 확정 필요 (현재 "추후 공지" 플레이스홀더)
- 공모전 포스터 초안(제출 마감·형식)과 Pohang_24_7 실제 `/submit` 구현 간 조율 필요
  ([SPEC-002](.moai/specs/SPEC-002-marketing-site-pivot/spec.md#content-source-of-truth) 참고)
